// isotope

var elem = document.querySelector('.masonry section ul');
var iso = new Isotope( elem, {
    // options
    itemSelector: '.masonry section li',
    // layoutMode: 'fitRows'
});

// $grid.isotope({ filter: '.odd' });

// 필터링
const btns = document.querySelectorAll('.masonry nav li a')

for(let btn of btns){
    btn.addEventListener('click',function(e){
        e.preventDefault()

        for(let btn of btns){   //각 버튼에 적용된 클라스 'on' 제거
            btn.classList.remove('on')
        }
        this.classList.add('on')  //클릭한 버튼에 클라스 'on' 추가
        const filterName = this.getAttribute('href')  //클릭한 버튼의 href 밸류를 가져옴

        iso.arrange({ filter: filterName });
    })
}


// 각 이미지를 클릭하면 팝업창이 뜨게
const items = document.querySelectorAll('.masonry section li')
const pop = document.querySelector('#popup')

for(const aa of items){
    aa.addEventListener('click', function(){
        const imgSrc = this.querySelector('img').getAttribute('src')
        const tit = this.querySelector('.tit').innerText;
        const desc = this.querySelector('.textWrap p:last-child').innerText;

        pop.classList.add('on')
        pop.querySelector('img').setAttribute('src',imgSrc)
        pop.querySelector('.tit').innerText = tit;
        pop.querySelector('.textWrap p:last-child').innerText = desc;
    })
}

/* 닫기 */
pop.addEventListener('click',function(){
    pop.classList.remove('on')
})