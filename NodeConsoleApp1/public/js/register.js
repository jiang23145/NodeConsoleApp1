
document.getElementById("1").addEventListener("click",()=>getbooks(44,54))
document.getElementById("2").addEventListener("click",()=>getbooks(55,65))			
document.getElementById("3").addEventListener("click",()=>getbooks(66,76))
document.getElementById("4").addEventListener("click",()=>getbooks(76,86))	
async function getbooks(page=44,lastpage=54) {
	const response = await fetch(' http://127.0.0.1:3000/books', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ page, lastpage })
        });
        const books = await response.json();
         init(books); // 获取html字符串
        
    }

function init(books) {
	const imgurl = null;
	let html = '';
	books.forEach(book => {
		console.log(typeof book.cover_url);
		html += `
			    <div class="col">
			        <div class="card h-100">
			            <img src="/proxy-img?${book.cover_url}" class="card-img-top" alt="书籍封面"/>
			            <div class="card-body d-flex flex-column">
			                <div class="w-100 flex-grow-1"></div>
			                <h5 class="card-title text-truncate">${book.title}</h5>
			                <div class="card-text w-100 d-flex flex-nowrap justify-content-between">
			                    <span class="text-truncate" style="width:60%">作者: ${book.author}</span>
			                    <span class="w-auto text-end">定价: ¥${book.price}</span>
			                </div>
			            </div>
			        </div>
			    </div>
			`
	});
		document.getElementById("nihao").innerHTML = html;// 返回html字符串
	}
	//setInterval(() => {
	//	const v = document.querySelector('#video_html5_api');
	//	v.playbackRate = 8.0;
	//	if (v && v.paused) v.play();
	//}, 500);
