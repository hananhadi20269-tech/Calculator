document.getElementById("calc-btn").addEventListener("click", function() {

  // أضع متغير للرقم الأول وأربطه بالـ input
  let First = document.getElementById("first-input").value;

  // أضع متغير للرقم الثاني وأربطه بالـ input
  let Second = document.getElementById("second-input").value;

  // استخدم try لاحل مشكلة throw  اضع بداخلها الدالة المسؤولية عن الاستدعاء

  try{

      // أرسل الرقمين إلى دالة القسمة
  let result = divide(Number(First), Number(Second));

  // أعرض النتيجة
  document.getElementById("result").innerHTML = result;
  }

  // و كيفية الحل  بي catch من خلالها اظهر رسالة الخطا منها
  catch(error){
    alert("Error"+error)
  }


});


// دالة القسمة
function divide(num1, num2) {
  // استخدم الشرط مع throw لارمي التعديل و يتم تعديله بدالة الخاصة به افضل

  if(num2 ==0){
    throw "you can't divide by zero"
  }
  return num1 / num2;
}
