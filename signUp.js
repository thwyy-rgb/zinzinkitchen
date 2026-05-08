const dangky = () => {
    const wrap = document.querySelector("#signupForm");
    if (!wrap) return;

    wrap.addEventListener("submit", (e) => {
        e.preventDefault();
        
        
        const local = localStorage.getItem("account");
        const data = local ? JSON.parse(local) : [];

        const userName = document.querySelector("#fname").value.trim();
        const password = document.querySelector("#lname").value.trim();

        if (!userName || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        
        if (password.length < 6) {
            alert("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        let ex = data.some(item => item.username === userName);

        if (ex) {
            alert("Tên đăng nhập đã tồn tại!");
        } else {
            const newUser = { username: userName, pw: password };
            data.push(newUser);
            localStorage.setItem("account", JSON.stringify(data));

            alert("Đăng ký thành công! Hãy đăng nhập để tiếp tục.");
            
            
            localStorage.removeItem("currentUser");
            window.location.href = "index.html";
        }
    });
};
dangky();