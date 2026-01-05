let switched = 1
let operator = false
let minus = false

function answer(solve){
  let result = eval(solve);
  return result
}
function switchSolve(a,b){
  switched = switched === 1 ? 2 : 1;
  return switched
}

function quadraticformular(a,b,c) {
let negative = -b
let square = b*b
let multiply = 4*a*c
let sqrt= Math.sqrt(square - multiply)
let add = negative + sqrt
let division = 2*a
let x1 = add/division

let x2 = (negative - sqrt)/division
let result = 'X1 =' + x1 +  "<br>" + 'X2 =' + x2
return result
}    



$(document).ready(function () {
  $('.num').click(function(){
    let keys = parseInt($(this).val())
    let currentScreenValue = $('.display').val()
    $('.display').val(currentScreenValue + keys)
    operator = false
      minus = false
  })

  $('.operators').click(function(){
    let operators = $(this).val()
    let currentScreenValue = $('.display').val()
    if( currentScreenValue !=='' && !operator){
      $('.display').val(currentScreenValue + operators)
      operator = true
      minus = false
    }
  })

  $('.minus').click(function(){
    let operators = $(this).val()
    let currentScreenValue = $('.display').val()
    if(!minus){
      $('.display').val(currentScreenValue + operators)
      operator = true
      minus = true
    }
  })
  
  $('.clear').click(function(){
    $('.display').val("")
  });
  $('.delete').click(function(){
    let currentScreenValue = $('.display').val()
     $('.display').val(currentScreenValue.slice(0, -1))
  });

  $(".equalto").click(function(){
    let currentScreenValue = $('.display').val()
  if (switched === 1){
     $('.display').val(answer(currentScreenValue)) 
  }else{
    let numA = parseInt($('#a').val());
    let numB = parseInt($('#b').val());
    let numC = parseInt($('#c').val());
    $('#eqin').html(quadraticformular(numA,numB,numC)).show()
    $('#eqinputs').fadeOut()
  }
  })

  $('#eqin').click(function(){
    $('#eqin').fadeOut()
    $('#eqinputs').fadeIn()
  })
  // $('.special').click(function(){
  //   let val = $(this).val();   
  //   let currentScreenValue = $('.display').val();
  //   $('.display').val(currentScreenValue + val)
  // })

  $('#footer').click(function(){
    $('.all').slideToggle();
    $('#input').slideToggle();
    switched = switchSolve()
  })
})