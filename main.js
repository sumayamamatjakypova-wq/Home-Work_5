let num = Number(prompt("Введите число:"));

switch (true) {
    case isNaN(num):
        alert("введите только числа");
        break;

        case num % 2 === 0:
            alert("четное");
            break;

            default:
                alert("нечетное");
}

///let num = Number(prompt("Введите число:"));

///alert(
 /// isNaN(num)
   /// ? "введите только числа"
   /// : num % 2 === 0
  ///  ? "четное"
///: "нечетное"
///);
