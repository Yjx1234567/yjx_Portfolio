// 多语言配置
const translations = {
    zh: {
        // 导航
        nav_portfolio: '我的作品集',
        nav_home: '首页',
        nav_about: '关于我',
        nav_projects: '项目',
        nav_contact: '联系',
        
        // 首页
        hero_title: '🌸 咿呀哈！乌萨奇 🌸',
        hero_subtitle: 'Chiikawa 世界最可爱的黄色小兔子！',
        cta_button: '查看我的作品',
        
        // 关于我
        about_title: '🐰 关于我 🐰',
        about_subtitle: 'YanJunXiong - AI与Java技术专家',
        about_intro_1: '你好！我是YanJunXiong，一名热爱技术的AI与Java开发专家 🚀',
        about_intro_2: '我擅长使用AI技术解决复杂问题，熟练掌握Java编程语言，在前沿技术领域有着丰富的实践经验。除了技术之外，我热爱旅游，喜欢用脚步丈量世界，也喜欢可爱的乌萨奇，相信技术也可以很温暖！',
        about_intro_3: '我相信AI技术将改变世界，而Java是企业级应用的基石。让我们一起用技术创造更美好的未来吧 🌟',
        about_skills_title: '💻 技术技能',
        skill_java: 'Java (最熟悉)',
        skill_c: 'C语言',
        skill_python: 'Python',
        skill_vue: 'Vue.js',
        skill_mongodb: 'MongoDB',
        skill_ai: 'AI/机器学习',
        about_timeline_title: '🎓 专业经历',
        about_timeline_tsinghua: '清华大学',
        about_timeline_tsinghua_desc: '计算机科学与技术 本科',
        about_timeline_stanford: '斯坦福大学',
        about_timeline_stanford_desc: '计算机科学 硕士',
        about_timeline_google: 'Google',
        about_timeline_google_desc: '软件工程师',
        about_timeline_openai: 'OpenAI',
        about_timeline_openai_desc: '软件工程师',
        about_achievements_title: '🏆 个人成就',
        about_achievement_tsinghua: '清华大学优秀毕业生',
        about_achievement_tsinghua_desc: '以优异成绩毕业，获得优秀毕业生称号',
        about_achievement_mvp: '微软MVP (Most Valuable Professional)',
        about_achievement_mvp_desc: '获得微软最有价值专家认证',
        about_achievement_huawei: '华为开发者认证',
        about_achievement_huawei_desc: '获得华为高级开发者认证',
        
        // 项目
        projects_title: '项目展示',
        project1_title: '智能AI助手',
        project1_desc: '基于深度学习的智能对话系统',
        project2_title: '企业级Java应用',
        project2_desc: '高性能微服务架构解决方案',
        project3_title: '旅游分享平台',
        project3_desc: '记录美好旅行时光的应用',
        
        // 联系
        contact_title: '联系我',
        contact_subtitle: '让我们一起交流合作！',
        contact_info_title: '联系方式',
        contact_email_label: '邮箱：',
        contact_website_label: '个人网页：',
        contact_website_link: '点击访问',
        contact_social_title: '社交媒体',
        contact_form_title: '发送消息',
        contact_form_name: '姓名',
        contact_form_name_placeholder: '请输入您的姓名',
        contact_form_email: '邮箱',
        contact_form_email_placeholder: '请输入您的邮箱',
        contact_form_message: '留言',
        contact_form_message_placeholder: '请输入您的留言内容',
        contact_form_submit: '发送消息',
        
        // 页脚
        footer_links: '快速链接',
        footer_social: '社交媒体',
        footer_contact: '联系方式',
        footer_email: '邮箱: 634009266@qq.com',
        footer_address: '地址: 中国，北京',
        footer_copyright: '&copy; 2024 我的作品集. 保留所有权利.'
    },
    en: {
        // 导航
        nav_portfolio: 'My Portfolio',
        nav_home: 'Home',
        nav_about: 'About Me',
        nav_projects: 'Projects',
        nav_contact: 'Contact',
        
        // 首页
        hero_title: '🌸 Hello! I\'m YanJunXiong 🌸',
        hero_subtitle: 'AI & Java Technology Expert',
        cta_button: 'View My Works',
        
        // 关于我
        about_title: '🐰 About Me 🐰',
        about_subtitle: 'YanJunXiong - AI & Java Technology Expert',
        about_intro_1: 'Hello! I\'m YanJunXiong, a passionate AI & Java development expert 🚀',
        about_intro_2: 'I specialize in using AI technology to solve complex problems, proficient in Java programming, with rich practical experience in cutting-edge technology. Besides technology, I love traveling and exploring the world, and I\'m also a fan of Chiikawa, believing that technology can be warm!',
        about_intro_3: 'I believe AI technology will change the world, and Java is the cornerstone of enterprise applications. Let\'s create a better future with technology 🌟',
        about_skills_title: '💻 Technical Skills',
        skill_java: 'Java (Most Proficient)',
        skill_c: 'C Language',
        skill_python: 'Python',
        skill_vue: 'Vue.js',
        skill_mongodb: 'MongoDB',
        skill_ai: 'AI/Machine Learning',
        about_timeline_title: '🎓 Professional Experience',
        about_timeline_tsinghua: 'Tsinghua University',
        about_timeline_tsinghua_desc: 'Bachelor in Computer Science & Technology',
        about_timeline_stanford: 'Stanford University',
        about_timeline_stanford_desc: 'Master in Computer Science',
        about_timeline_google: 'Google',
        about_timeline_google_desc: 'Software Engineer',
        about_timeline_openai: 'OpenAI',
        about_timeline_openai_desc: 'Software Engineer',
        about_achievements_title: '🏆 Personal Achievements',
        about_achievement_tsinghua: 'Outstanding Graduate of Tsinghua University',
        about_achievement_tsinghua_desc: 'Graduated with excellent grades, received Outstanding Graduate title',
        about_achievement_mvp: 'Microsoft MVP (Most Valuable Professional)',
        about_achievement_mvp_desc: 'Received Microsoft Most Valuable Professional certification',
        about_achievement_huawei: 'Huawei Developer Certification',
        about_achievement_huawei_desc: 'Received Huawei Advanced Developer Certification',
        
        // 项目
        projects_title: 'Projects',
        project1_title: 'Intelligent AI Assistant',
        project1_desc: 'Intelligent dialogue system based on deep learning',
        project2_title: 'Enterprise Java Application',
        project2_desc: 'High-performance microservices architecture solution',
        project3_title: 'Travel Sharing Platform',
        project3_desc: 'Application for recording beautiful travel moments',
        
        // 联系
        contact_title: 'Contact Me',
        contact_subtitle: 'Let\'s communicate and cooperate together!',
        contact_info_title: 'Contact Information',
        contact_email_label: 'Email: ',
        contact_website_label: 'Personal Website: ',
        contact_website_link: 'Click to Visit',
        contact_social_title: 'Social Media',
        contact_form_title: 'Send Message',
        contact_form_name: 'Name',
        contact_form_name_placeholder: 'Please enter your name',
        contact_form_email: 'Email',
        contact_form_email_placeholder: 'Please enter your email',
        contact_form_message: 'Message',
        contact_form_message_placeholder: 'Please enter your message',
        contact_form_submit: 'Send Message',
        
        // 页脚
        footer_links: 'Quick Links',
        footer_social: 'Social Media',
        footer_contact: 'Contact',
        footer_email: 'Email: 634009266@qq.com',
        footer_address: 'Location: Beijing, China',
        footer_copyright: '&copy; 2024 My Portfolio. All rights reserved.'
    }
};

// 当前语言
let currentLanguage = 'zh';

// 切换语言
function toggleLanguage() {
    currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh';
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
}

// 更新页面语言
function updateLanguage() {
    // 更新所有带有 data-lang 属性的元素
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // 更新占位符
    document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });
    
    // 更新语言切换按钮
    updateLanguageButton();
}

// 更新语言按钮
function updateLanguageButton() {
    const langButton = document.querySelector('.lang-toggle');
    if (langButton) {
        langButton.textContent = currentLanguage === 'zh' ? 'EN' : '中文';
        langButton.setAttribute('title', currentLanguage === 'zh' ? 'Switch to English' : '切换到中文');
    }
}

// 初始化语言
function initLanguage() {
    const savedLanguage = localStorage.getItem('language') || 'zh';
    currentLanguage = savedLanguage;
    updateLanguage();
}

// 暴露函数到全局作用域
window.toggleLanguage = toggleLanguage;

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
} else {
    initLanguage();
}