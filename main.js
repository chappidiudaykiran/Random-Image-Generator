const imagewrapper=document.querySelector('.images-wrapper');
const loadmoreimages=document.querySelector('.load-more-images');
let count=1;
function fetchrandomiamges(getcount){
    for(let i=getcount;i<getcount+4;i++){
        let imgelement=document.createElement('img');
        imgelement.src=`https://picsum.photos/300?random=${i}`;
        imagewrapper.appendChild(imgelement);
    }
}
fetchrandomiamges(count);
loadmoreimages.addEventListener('click', () => {
    fetchrandomiamges(count+=4);
});