const { jsPDF } = window.jspdf;
const NUM_CARDS = 8;

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('card-input-form');
    const inputContainer = document.getElementById('product-inputs-container');
    const printContainer = document.getElementById('print-container');
    const downloadBtn = document.getElementById('download-pdf-btn');

    // 1. 生成 8 組輸入欄位
    generateInputFields();

    // 2. 頁面載入時先用預設值生成一次卡片 (如果沒有填值，卡片會是空的)
    generateCards();

    // 3. 綁定事件
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        generateCards();
    });
    downloadBtn.addEventListener('click', downloadPDF);


    /**
     * 輔助函數：生成 8 組輸入欄位
     */
    function generateInputFields() {
        for (let i = 1; i <= NUM_CARDS; i++) {
            const fieldset = document.createElement('fieldset');
            fieldset.innerHTML = `
                <legend>卡片 ${i} 資訊</legend>
                <label for="name-${i}">商品名稱:</label>
                <input type="text" id="name-${i}" data-index="${i}" value="${i === 1 ? '韓國辛拉麵' : ''}">
                
                <label for="discount-${i}">折扣資訊:</label>
                <input type="text" id="discount-${i}" data-index="${i}" value="${i === 1 ? '買一送一' : ''}">
                
                <label for="price-${i}">金額/價格:</label>
                <input type="text" id="price-${i}" data-index="${i}" value="${i === 1 ? '2 件 49 元' : ''}">
            `;
            inputContainer.appendChild(fieldset);
        }
    }


    /**
     * 核心函數：讀取 8 組數據並生成卡片
     */
    function generateCards() {
        printContainer.innerHTML = '';
        const allCardData = [];

        // 4. 迴圈讀取 8 組資料
        for (let i = 1; i <= NUM_CARDS; i++) {
            const productName = document.getElementById(`name-${i}`).value.trim();
            const discountInfo = document.getElementById(`discount-${i}`).value.trim();
            const price = document.getElementById(`price-${i}`).value.trim();

            allCardData.push({
                productName: productName,
                discountInfo: discountInfo,
                price: price
            });
        }

        // 5. 根據 allCardData 渲染 8 張卡片
        allCardData.forEach(data => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('info-card');

            // 檢查是否有足夠資訊，如果沒有，就顯示空卡
            if (data.productName || data.discountInfo || data.price) {
                cardElement.innerHTML = `
                    <div class="card-product-name">${data.productName}</div>
                    <div class="card-discount-info">${data.discountInfo}</div>
                    <div class="card-price">${data.price}</div>
                `;
            } else {
                // 如果欄位都空白，卡片顯示為空白，但不影響排版
                cardElement.innerHTML = '';
            }

            printContainer.appendChild(cardElement);
        });
    }

    /**
     * 下載 PDF 函數 (保持不變)
     */
    function downloadPDF() {
        const element = document.getElementById('print-container');
        downloadBtn.style.display = 'none';

        html2canvas(element, {
            scale: 2,
            useCORS: true
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdfWidth = 210;
            const pdfHeight = 297;
            const imgHeight = canvas.height * pdfWidth / canvas.width;

            const pdf = new jsPDF('p', 'mm', 'a4');
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
            pdf.save('A4_Multi_Promo_Cards.pdf');

            downloadBtn.style.display = 'block';
        }).catch(error => {
            console.error('PDF 生成失敗:', error);
            alert('PDF 生成失敗！');
            downloadBtn.style.display = 'block';
        });
    }
});