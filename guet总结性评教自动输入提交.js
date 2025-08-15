// ==UserScript==
// @name         Evaluation Student Frontend Helper
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  try to take over the world!
// @author       You
// @match        *://*/*evaluation-student-frontend*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=tampermonkey.net
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // 确保页面加载完成后再启动脚本
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(initScript, 5000);
        });
    } else {
        // DOM已经加载完成
        setTimeout(initScript, 5000);
    }

    function initScript() {
        // 查找所有类为dropdown-menu-item-wrapper的元素
        const dropdownItems = document.querySelectorAll('.dropdown-menu-item-wrapper');
        
        // 遍历所有找到的元素
        dropdownItems.forEach(item => {
            // 点击该元素
            item.click();
            
            // 获取该元素的所有子元素
            const children = item.children;
            
            // 如果有子元素
            if (children.length > 0) {
                // 随机决定是点击最后一个子元素还是倒数第二个子元素
                // 如果有至少两个子元素，随机选择倒数第二个；否则点击最后一个
                if (children.length >= 2 && Math.random() < 0.5) {
                    // 点击倒数第二个子元素
                    const secondLastChild = children[children.length - 2];
                    secondLastChild.click();
                } else {
                    // 点击最后一个子元素
                    const lastChild = children[children.length - 1];
                    lastChild.click();
                }
            }
        });
        
        // 查找所有类为dropdown-menu-foot的元素
        const dropdownFoots = document.querySelectorAll('.dropdown-menu-foot');
        
        // 遍历所有找到的元素
        dropdownFoots.forEach(foot => {
            // 获取该元素的所有子元素
            const children = foot.children;
            
            // 如果有子元素，则点击最后一个子元素
            if (children.length > 0) {
                const lastChild = children[children.length - 1];
                lastChild.click();
            }
        });
        
        // 查找所有textarea元素
        const textareaElements = document.querySelectorAll('textarea');
        
        // 为第一个textarea输入指定内容
        if (textareaElements.length > 0) {
            textareaElements[0].value = "这门课程给我留下了非常深刻的印象。老师的教学方式生动有趣，善于通过案例分析和互动讨论引导学生思考，课堂氛围轻松活跃。课程内容设计合理，理论与实践结合紧密，让我对专业知识有了更系统的理解。小组合作项目锻炼了我的团队协作能力，收获颇丰。如果能在课后提供更多拓展阅读资料，并增加一些实操环节，学习效果会更好。总体来说，这是一门兼具深度和广度的优质课程。";
            
            // 触发input事件
            textareaElements[0].dispatchEvent(new Event('input', { bubbles: true }));
        }
        
        // 为第二个textarea输入指定内容
        if (textareaElements.length > 1) {
            textareaElements[1].value = "这位老师师德高尚，治学严谨，将爱国教育融入专业教学。他讲解深入浅出，注重培养学生思辨能力，既严格又关怀学生。建议增加现代化教学手段，提升课堂互动性。";
            
            // 触发input事件
            textareaElements[1].dispatchEvent(new Event('input', { bubbles: true }));
        }
        
        // 查找所有单选按钮
        const radioButtons = document.querySelectorAll('label.el-radio');
        
        // 遍历所有单选按钮
        radioButtons.forEach(radio => {
            // 获取单选按钮的文本内容
            const labelText = radio.querySelector('.el-radio__label').textContent.trim();
            
            // 如果文本内容为"是"或"优秀"，则选中该单选按钮
            if (labelText === "是" || labelText === "优秀") {
                const radioInput = radio.querySelector('input[type="radio"]');
                if (radioInput && !radioInput.checked) {
                    // 模拟点击事件来选中单选按钮
                    radio.click();
                }
            }
        });
        
        // 查找并点击"匿名提交"按钮
        const submitButton = document.querySelector('button.el-button.submit-btn span');
        if (submitButton && submitButton.textContent.trim() === "匿名提交") {
            const button = submitButton.closest('button');
            if (button) {
                button.click();
            }
        }
    }
})();