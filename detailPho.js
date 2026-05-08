let savedComments = JSON.parse(localStorage.getItem('phoComments')) || [];


const saveToLocal = () => {
    localStorage.setItem('phoComments', JSON.stringify(savedComments));
};


const renderComments = () => {
    const list = document.getElementById('commentsList');
    const currentUser = localStorage.getItem("currentUser"); 
    
    if (!list) return;
    list.innerHTML = '';

    savedComments.forEach((comment, index) => {
        const isOwner = (currentUser === comment.ownerId && currentUser !== null);
        
        list.innerHTML += `
            <div class="comment-item">
                <div class="comment-avatar">${comment.name.charAt(0).toUpperCase()}</div>
                <div class="comment-content">
                    <div class="comment-author">
                        ${comment.name} 
                        ${isOwner ? '<span style="color:green; font-size:11px;">(Bạn)</span>' : ''}
                    </div>
                    <div class="comment-text">${comment.text}</div>
                    <div class="comment-actions">
                        ${isOwner ? `
                            <span onclick="editComment(${index})">Edit</span>
                            <span class="delete" onclick="deleteComment(${index})">Delete</span>
                        ` : ''} 
                    </div>
                </div>
            </div>`;
    });
};

const postComment = () => {
    const currentUser = localStorage.getItem("currentUser"); 
    const textInput = document.getElementById('userComment');
    const text = textInput.value.trim();

    if (!currentUser) {
        alert("Vui lòng đăng nhập để bình luận!");
        return;
    }

    if (text) {
        savedComments.unshift({ 
            name: currentUser, 
            text: text, 
            ownerId: currentUser 
        }); 
        saveToLocal();
        renderComments();
        textInput.value = '';
    } else {
        alert("Bạn chưa nhập nội dung!");
    }
};


window.deleteComment = (index) => {
    const currentUser = localStorage.getItem("currentUser");
    
    
    if (savedComments[index].ownerId !== currentUser) {
        alert("Bạn không có quyền xóa bình luận này!");
        return;
    }

    if (confirm("Xóa bình luận này nha?")) {
        savedComments.splice(index, 1);
        saveToLocal();
        renderComments();
    }
};


window.editComment = (index) => {
    const currentUser = localStorage.getItem("currentUser");
    const currentText = savedComments[index].text;

    if (savedComments[index].ownerId !== currentUser) {
        alert("Bạn không có quyền sửa bình luận này!");
        return;
    }

    const newText = prompt("Sửa lại bình luận:", currentText);
    if (newText !== null && newText.trim() !== "") {
        savedComments[index].text = newText.trim();
        saveToLocal();
        renderComments();
    }
};


document.getElementById('postBtn').addEventListener('click', postComment);


document.addEventListener('DOMContentLoaded', renderComments);