// 全局变量
let currentSlide = 1;
const totalSlides = 9;
let isTransitioning = false;

// DOM元素
const slidesWrapper = document.querySelector('.slides-wrapper');
const slides = document.querySelectorAll('.slide');
const progressDots = document.querySelectorAll('.dot');
const curtainLeft = document.querySelector('.curtain-left');
const curtainRight = document.querySelector('.curtain-right');
const modalOverlay = document.getElementById('modal-overlay');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initializePresentation();
    setupEventListeners();
    startPresentation();
});

// 初始化演示文稿
function initializePresentation() {
    // 设置初始状态
    slides.forEach((slide, index) => {
        if (index === 0) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    
    // 更新进度指示器
    updateProgressIndicator();
}

// 设置事件监听器
function setupEventListeners() {
    // 键盘导航
    document.addEventListener('keydown', handleKeyPress);
    
    // 进度点击导航
    progressDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (!isTransitioning) {
                goToSlide(index + 1);
            }
        });
    });
    
    // 卡片点击事件
    setupCardInteractions();
    
    // 弹窗事件
    setupModalEvents();
    
    // 鼠标滚轮导航
    document.addEventListener('wheel', handleWheelNavigation);
    
    // 触摸导航（移动设备）
    setupTouchNavigation();
}

// 键盘事件处理
function handleKeyPress(event) {
    if (isTransitioning) return;
    
    switch(event.key) {
        case 'ArrowRight':
        case ' ': // 空格键
            nextSlide();
            break;
        case 'ArrowLeft':
            prevSlide();
            break;
        case 'Home':
            goToSlide(1);
            break;
        case 'End':
            goToSlide(totalSlides);
            break;
        case 'Escape':
            closeModal();
            break;
    }
}

// 鼠标滚轮导航
function handleWheelNavigation(event) {
    if (isTransitioning) return;
    
    event.preventDefault();
    
    if (event.deltaY > 0) {
        nextSlide();
    } else {
        prevSlide();
    }
}

// 触摸导航设置
function setupTouchNavigation() {
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', (e) => {
        if (isTransitioning) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // 水平滑动
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        // 垂直滑动
        else if (Math.abs(diffY) > 50) {
            if (diffY > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    });
}

// 下一张幻灯片
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

// 上一张幻灯片
function prevSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

// 跳转到指定幻灯片
function goToSlide(slideNumber) {
    if (slideNumber === currentSlide || isTransitioning) return;
    
    isTransitioning = true;
    
    // 移除当前活动状态
    const currentSlideElement = document.querySelector('.slide.active');
    if (currentSlideElement) {
        currentSlideElement.classList.remove('active');
        currentSlideElement.classList.add('prev');
    }
    
    // 更新当前幻灯片索引
    const prevSlide = currentSlide;
    currentSlide = slideNumber;
    
    // 激活新幻灯片
    setTimeout(() => {
        const newSlideElement = document.querySelector(`[data-slide="${slideNumber}"]`);
        if (newSlideElement) {
            newSlideElement.classList.add('active');
            newSlideElement.classList.remove('prev');
        }
        
        // 清理之前的状态
        setTimeout(() => {
            slides.forEach(slide => {
                if (!slide.classList.contains('active')) {
                    slide.classList.remove('prev');
                }
            });
            
            isTransitioning = false;
            
            // 触发页面特定动画
            triggerSlideAnimations(slideNumber);
        }, 100);
    }, 50);
    
    // 更新进度指示器
    updateProgressIndicator();
}

// 更新进度指示器
function updateProgressIndicator() {
    progressDots.forEach((dot, index) => {
        if (index + 1 === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// 触发幻灯片特定动画
function triggerSlideAnimations(slideNumber) {
    switch(slideNumber) {
        case 2:
            animateCards('cards-container-2');
            break;
        case 5:
            animateCards('cards-container-5');
            break;
    }
}

// 卡片动画
function animateCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const cards = container.querySelectorAll('.info-card, .action-card');
    
    cards.forEach((card, index) => {
        // 重置动画状态
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.classList.add('card-animate');
            // 确保动画完成后卡片保持可见
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 600); // 动画持续时间
        }, index * 200 + 300);
    });
}

// 设置卡片交互
function setupCardInteractions() {
    console.log('🔧 设置卡片交互事件');
    
    // 检查当前页面状态
    console.log('当前页面:', currentSlide);
    const currentSlideElement = document.querySelector('.slide.active');
    console.log('当前活跃的slide:', currentSlideElement);
    
    // 检查页面上是否存在action-card元素
    const actionCards = document.querySelectorAll('.action-card');
    console.log('找到的action-card数量:', actionCards.length);
    actionCards.forEach((card, index) => {
        console.log(`卡片 ${index + 1}:`, card, '模态类型:', card.getAttribute('data-modal'));
        const cardRect = card.getBoundingClientRect();
        const cardStyle = window.getComputedStyle(card);
        console.log(`卡片 ${index + 1} 位置:`, cardRect);
        console.log(`卡片 ${index + 1} z-index:`, cardStyle.zIndex);
        console.log(`卡片 ${index + 1} visibility:`, cardStyle.visibility);
        console.log(`卡片 ${index + 1} display:`, cardStyle.display);
    });
    
    // 检查第5页的可见性
    const slide5 = document.querySelector('[data-slide="5"]');
    if (slide5) {
        const slide5Style = window.getComputedStyle(slide5);
        console.log('第5页样式:', {
            display: slide5Style.display,
            visibility: slide5Style.visibility,
            zIndex: slide5Style.zIndex,
            opacity: slide5Style.opacity
        });
    }
    
    // 使用事件委托来处理卡片点击，确保动态生成的元素也能响应
    document.addEventListener('click', (e) => {
        console.log('🖱️ 点击事件触发:', e.target);
        console.log('点击位置:', e.clientX, e.clientY);
        
        // 检查点击的元素是否是action-card或其子元素
        const actionCard = e.target.closest('.action-card');
        console.log('找到的action-card:', actionCard);
        
        if (actionCard) {
            console.log('✅ 卡片点击成功!');
            e.preventDefault();
            e.stopPropagation();
            const modalType = actionCard.getAttribute('data-modal');
            console.log('模态类型:', modalType);
            if (modalType) {
                console.log('🚀 准备打开模态框:', modalType);
                openModal(modalType);
            }
        } else {
            console.log('❌ 未点击到action-card');
        }
    });
}

// 设置弹窗事件
function setupModalEvents() {
    // 关闭按钮
    const closeBtns = document.querySelectorAll('.close-btn');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // 点击遮罩关闭
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// 打开弹窗
function openModal(modalType) {
    console.log('🔍 尝试打开模态框:', modalType);
    const modalId = `${modalType}-modal`;
    console.log('查找模态框ID:', modalId);
    
    const modal = document.getElementById(modalId);
    console.log('找到的模态框元素:', modal);
    
    if (!modal) {
        console.error('❌ 未找到模态框元素:', modalId);
        // 列出所有可用的模态框
        const allModals = document.querySelectorAll('.modal');
        console.log('页面上所有的模态框:', allModals);
        allModals.forEach(m => console.log('模态框ID:', m.id));
        return;
    }
    
    console.log('✅ 找到模态框，准备显示');
    
    // 隐藏所有弹窗
    document.querySelectorAll('.modal').forEach(m => {
        m.classList.remove('show');
    });
    
    // 显示遮罩
    modalOverlay.style.display = 'flex';
    console.log('遮罩已显示');
    
    // 显示指定弹窗
    setTimeout(() => {
        modal.classList.add('show');
        console.log('模态框已添加show类');
    }, 50);
    
    // 阻止背景滚动
    document.body.style.overflow = 'hidden';
}

// 关闭弹窗
function closeModal() {
    // 隐藏所有弹窗
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
    
    // 延迟隐藏遮罩
    setTimeout(() => {
        modalOverlay.style.display = 'none';
    }, 300);
    
    // 恢复背景滚动
    document.body.style.overflow = 'auto';
}

// 开始演示（幕布效果）
function startPresentation() {
    // 延迟打开幕布
    setTimeout(() => {
        curtainLeft.classList.add('open');
        curtainRight.classList.add('open');
        
        // 幕布打开后开始第一页动画
        setTimeout(() => {
            triggerSlideAnimations(1);
        }, 600);
    }, 1000);
}

// 重置演示
function resetPresentation() {
    currentSlide = 1;
    isTransitioning = false;
    
    // 重置幕布
    curtainLeft.classList.remove('open');
    curtainRight.classList.remove('open');
    
    // 重置幻灯片
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev');
        if (index === 0) {
            slide.classList.add('active');
        }
    });
    
    // 重置进度指示器
    updateProgressIndicator();
    
    // 关闭弹窗
    closeModal();
    
    // 重新开始
    setTimeout(() => {
        startPresentation();
    }, 500);
}

// 全屏切换
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('无法进入全屏模式:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// 添加全屏快捷键
document.addEventListener('keydown', (e) => {
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }
    if (e.key === 'r' || e.key === 'R') {
        if (e.ctrlKey) {
            e.preventDefault();
            resetPresentation();
        }
    }
});

// 页面可见性变化处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
    }
});

// 窗口大小变化处理
window.addEventListener('resize', () => {
    // 防抖处理
    clearTimeout(window.resizeTimeout);
    window.resizeTimeout = setTimeout(() => {
        // 重新计算布局
        updateLayout();
    }, 250);
});

// 更新布局
function updateLayout() {
    // 重新计算卡片动画
    if (currentSlide === 2 || currentSlide === 5) {
        const containerId = currentSlide === 2 ? 'cards-container-2' : 'cards-container-5';
        setTimeout(() => {
            animateCards(containerId);
        }, 100);
    }
}

// 导出全局函数（用于调试）
window.presentationControls = {
    goToSlide,
    nextSlide,
    prevSlide,
    resetPresentation,
    toggleFullscreen,
    openModal,
    closeModal
};

// 控制台提示
console.log('🎯 HUBUSEC 2025 招新宣讲已加载');
console.log('⌨️  快捷键：');
console.log('   → 或 空格：下一页');
console.log('   ←：上一页');
console.log('   Home：第一页');
console.log('   End：最后一页');
console.log('   F11：全屏切换');
console.log('   Ctrl+R：重置演示');
console.log('   Esc：关闭弹窗');
console.log('🖱️  也可以使用鼠标滚轮或触摸滑动导航');
console.log('📱 移动设备支持触摸手势导航');

// 添加测试函数到全局作用域
window.testModal = function(modalType) {
    console.log('🧪 测试模态框:', modalType);
    openModal(modalType);
};

// 添加快速测试
window.testCardClick = function() {
    console.log('🧪 测试卡片点击');
    const firstCard = document.querySelector('.action-card');
    if (firstCard) {
        console.log('找到第一个卡片:', firstCard);
        firstCard.click();
    } else {
        console.log('未找到任何卡片');
    }
};

// 添加导航到第5页的测试函数
window.goToPage5 = function() {
    console.log('🎯 导航到第5页');
    goToSlide(5);
    setTimeout(() => {
        console.log('当前页面:', currentSlide);
        const actionCards = document.querySelectorAll('.action-card');
        console.log('第5页action-card数量:', actionCards.length);
        actionCards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            console.log(`卡片${index + 1}位置:`, rect);
        });
    }, 1000);
};