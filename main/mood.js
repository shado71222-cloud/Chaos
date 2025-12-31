var namee = prompt("name plz", "guest");
var age = +prompt("what is your age");
var mood = confirm("are you happy?");
var partner = confirm("are you in a relationship?");
document.write(age + " years old " + namee + " is ");

if (mood == true) {
  document.write("happy");
  if (partner == false) {document.write(" and delusional") }
}

if (mood == false) {
  document.write("broken and ");
  if (partner == true) { document.write("depressed"); }
  else { document.write("a loser"); }
}

