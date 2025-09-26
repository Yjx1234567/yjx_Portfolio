// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 处理图片加载错误
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgNzVIMjI1VjEyNUgxNzVWNzVaIiBmaWxsPSIjOUI5QjlCIi8+CjxwYXRoIGQ9Ik0xNTAgMTAwSDI1MFYxNTBIMTUwVjEwMFoiIGZpbGw9IiM5QjlCOUIiLz4KPHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEyMCIgcj0iNDAiIGZpbGw9IiM5QjlCOUIiLz4KPHBhdGggZD0iTTEwMCAyMDBIMjAwVjI2MEgxMDBWMjAwWiIgZmlsbD0iIzlCOUI5QiIvPgo8L3N2Zz4KPC9zdmc+';
            this.alt = '图片加载失败';
        });
    });

    // 移动端导航菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 汉堡菜单点击事件
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 导航链接点击事件（关闭移动端菜单）
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 滚动时添加导航栏阴影效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        }
    });

    // 为所有section添加滚动动画
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // 页面加载完成后的欢迎动画
    setTimeout(function() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
    }, 300);
});

// 平滑滚动到指定部分
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // 减去导航栏高度
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// 显示项目详情
function showProjectDetails(projectId) {
    const projectDetails = {
        project1: {
            title: '🌸 可爱网站设计',
            description: '这是一个充满温暖和可爱的响应式网站项目，采用粉色系设计和温柔的用户体验，就像乌萨奇一样让人心情愉悦！💖',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', '💖'],
            link: '#'
        },
        project2: {
            title: '📱 可爱应用开发',
            description: '使用React Native开发的跨平台可爱应用，具有温暖人心的用户体验，让每个用户都感受到乌萨奇般的快乐！🌸',
            technologies: ['React Native', 'Redux', 'Firebase', '🌸'],
            link: '#'
        },
        project3: {
            title: '🤖 可爱AI系统',
            description: '基于机器学习的可爱AI推荐系统，为用户提供温暖贴心的内容推荐服务，就像乌萨奇一样善解人意！✨',
            technologies: ['Python', 'TensorFlow', '深度学习', '✨'],
            link: '#'
        }
    };

    const project = projectDetails[projectId];
    if (project) {
        // 创建模态框显示项目详情
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <div class="tech-stack">
                    <h3>使用技术：</h3>
                    <ul>
                        ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <a href="${project.link}" class="modal-btn primary">查看项目</a>
                    <button class="modal-btn secondary" onclick="closeModal()">关闭</button>
                </div>
            </div>
        `;

        // 添加模态框样式
        const modalStyles = `
            .project-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                background-color: white;
                padding: 2rem;
                border-radius: 10px;
                max-width: 600px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
                animation: slideIn 0.3s ease;
            }
            
            .close-modal {
                position: absolute;
                top: 1rem;
                right: 1rem;
                font-size: 2rem;
                cursor: pointer;
                color: #999;
            }
            
            .close-modal:hover {
                color: #333;
            }
            
            .tech-stack ul {
                list-style: none;
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin: 1rem 0;
            }
            
            .tech-stack li {
                background-color: #3498db;
                color: white;
                padding: 0.3rem 0.8rem;
                border-radius: 20px;
                font-size: 0.9rem;
            }
            
            .modal-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
            }
            
            .modal-btn {
                padding: 0.8rem 1.5rem;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                text-decoration: none;
                text-align: center;
                transition: all 0.3s ease;
            }
            
            .modal-btn.primary {
                background-color: #3498db;
                color: white;
            }
            
            .modal-btn.primary:hover {
                background-color: #2980b9;
            }
            
            .modal-btn.secondary {
                background-color: #95a5a6;
                color: white;
            }
            
            .modal-btn.secondary:hover {
                background-color: #7f8c8d;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideIn {
                from { transform: translateY(-50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;

        // 添加样式到head
        const styleSheet = document.createElement('style');
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);

        // 添加模态框到body
        document.body.appendChild(modal);

        // 关闭模态框事件
        modal.querySelector('.close-modal').addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // ESC键关闭模态框
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }
}

// 关闭模态框
function closeModal() {
    const modal = document.querySelector('.project-modal');
    if (modal) {
        modal.remove();
        // 移除样式表
        const styleSheet = document.querySelector('style');
        if (styleSheet && styleSheet.textContent.includes('.project-modal')) {
            styleSheet.remove();
        }
    }
}

// 处理联系表单提交
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // 简单的表单验证
    if (!data.name || !data.email || !data.message) {
        alert('请填写所有必填字段！');
        return;
    }
    
    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('请输入有效的邮箱地址！');
        return;
    }
    
    // 显示加载状态
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '发送中...';
    submitBtn.disabled = true;
    
    // 模拟发送请求
    setTimeout(function() {
        // 这里可以添加实际的发送逻辑，比如发送到后端API
        console.log('表单数据:', data);
        
        // 显示成功消息
        alert('消息发送成功！我会尽快回复您。');
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// 打开社交媒体链接
function openSocialLink(platform) {
    const socialLinks = {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com'
    };
    
    const link = socialLinks[platform];
    if (link) {
        window.open(link, '_blank');
    }
}

// 打开个人网页
function openPersonalWebsite() {
    // 这里可以替换为您的实际个人网站URL
    alert('个人网页正在建设中，敬请期待！');
}

// 添加页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 为所有按钮添加点击效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 创建涟漪效果
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // 添加涟漪动画样式
    const rippleStyles = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = rippleStyles;
    document.head.appendChild(styleSheet);
});

// 添加打字机效果到标题
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 页面加载完成后为英雄区域标题添加打字机效果
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// 控制台输出欢迎信息
console.log('%c欢迎来到我的作品集网站！', 'color: #3498db; font-size: 20px; font-weight: bold;');
console.log('%c如果您对代码感兴趣，欢迎查看源码！', 'color: #27ae60; font-size: 16px;');

// 主题切换功能
function toggleTheme() {
    const html = document.documentElement;
    const themeBtn = document.querySelector('.theme-btn');
    const themeIcon = document.querySelector('.theme-icon');
    
    // 获取当前主题
    const currentTheme = html.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // 切换到浅色模式
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeIcon.textContent = '🌙';
        themeBtn.title = '切换到深色模式';
    } else {
        // 切换到深色模式
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon.textContent = '☀️';
        themeBtn.title = '切换到浅色模式';
    }
}

// 初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const html = document.documentElement;
    const themeBtn = document.querySelector('.theme-btn');
    const themeIcon = document.querySelector('.theme-icon');
    
    if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        themeBtn.title = '切换到浅色模式';
    } else {
        html.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        themeBtn.title = '切换到深色模式';
    }
}

// 页面加载时初始化主题
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
});

// 监听系统主题变化
if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    // 如果用户没有手动设置过主题，则跟随系统
    mediaQuery.addListener(function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.documentElement.setAttribute('data-theme', 'dark');
                document.querySelector('.theme-icon').textContent = '☀️';
            } else {
                document.documentElement.removeAttribute('data-theme');
                document.querySelector('.theme-icon').textContent = '🌙';
            }
        }
    });
}