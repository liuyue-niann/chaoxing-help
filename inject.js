(function(){
    // 页面上下文中的原始函数（你的逻辑保持不变）
    window.injectCodeByAriaLabel = function(ariaLabel, code) {
        let tryCount = 0;
        const maxTries = 5;
        const interval = 500;
        const timer = setInterval(() => {
            try {
                const targetElement = document.querySelector(`[aria-label="${ariaLabel}"]`);
                if (!targetElement) throw new Error(`未找到aria-label="${ariaLabel}"的元素`);

                const editorContainer = targetElement.querySelector('.proceduralQue');
                if (!editorContainer) throw new Error('未找到子元素编辑器容器（.proceduralQue）');

                const businessId = editorContainer.getAttribute('data');
                if (!businessId) throw new Error('编辑器容器缺少data属性');

                // 关键：访问页面上下文的全局变量
                const editor = window.codeEditors && window.codeEditors[businessId];
                if (!editor || typeof editor.setValue !== 'function')
                    throw new Error(`未找到ID为${businessId}的编辑器实例`);

                editor.setValue(code);
                if (typeof editor.refresh === 'function') editor.refresh();
                clearInterval(timer);
                console.log(`✅ 注入成功！编辑器ID：${businessId}`);
            } catch (error) {
                tryCount++;
                if (tryCount >= maxTries) {
                    clearInterval(timer);
                    console.error(`❌ 注入失败：${error.message}`);
                } else {
                    console.log(`🔄 重试中（${tryCount}/${maxTries}）：${error.message}`);
                }
            }
        }, interval);
    };

    // 监听 content script 的消息
    window.addEventListener('message', (event) => {
        if (event.source !== window) return;
        const data = event.data;
        if (data && data.__EXTENSION_INJECT__) {
            try {
                window.injectCodeByAriaLabel(data.ariaLabel, data.code);
            } catch (e) {
                console.error('页面执行注入出错:', e);
            }
        }
    }, false);

    // 标记注入成功
    window.__INJECT_FN_INSTALLED__ = true;
    console.log('✅ 外部注入脚本加载完毕');
})();