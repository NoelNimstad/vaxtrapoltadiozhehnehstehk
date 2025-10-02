const work = document.getElementsByTagName("s");
for(let i = 0; i < work.length; i++)
{
    work[i].innerText = alphabet(work[i].innerText);
}