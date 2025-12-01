// let age = Number(prompt("إدخل عمرك :"));
let isBlacklisted = confirm(" هل انت موجودًا في القائمة السوداء ؟ (إذا كنت محظور اضغط OK)") ; 
let age = Number(prompt( ":عمر المستخدم "));
let hasSecurityPass = confirm("هل تحمل بطاقة تصريح ؟ (إذا كنت تحمل اضغط OK)") ;
let clearanceLevel = Number( prompt("ما مستوى التصريح عندك ؟ (المدى الصحيح 1 إلى 5)"));  // 

// First line

 if( isBlacklisted ) {
    document.write("تم رفض الدخول: المستخدم محظور. ")
}

// Sacund line

else if(age < 18 || !hasSecurityPass){
    document.write("تم رفض الدخول: الشروط الأساسية غير مكتملة.")
    
}

// Therrd line

else if(clearanceLevel >= 4 ) {
    document.write("تم السماح بالدخول: صلاحية كاملة.");
}

// Forth line

else if(clearanceLevel === 2 || clearanceLevel === 3 ) {
    document.write("تم السماح بالدخول: صلاحية محدودة.")
}

// fifth line

else if(clearanceLevel === 1){
    document.write("تم السماح بالدخول: صلاحية زائر فقط.")

}





