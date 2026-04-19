let count = 0;
const value = document.getElementById('value')
const btnDecrease = document.getElementById('de')
const btnReset = document.getElementById('re')
const btnIncrease = document.getElementById('in')

function updateColor() {
    if(count> 0){
        value.style.color = 'green'
    }else if (count < 0){
        value .style.color = 'red'
    }else {
        value.style.color = '#000080';
    }
}
btnIncrease.addEventListener('click', function() {
    count++;
    value.textContent = count;
})
btnDecrease.addEventListener('click', function() {
    count--;
    value.textContent = count;
})
btnReset.addEventListener('click',function() {
    count = 0;
    value.textContent = count;
})