let dictionary;
(async() =>
{
    const CSV = await fetch("./dictionary.csv");
    const content = await CSV.text();
    dictionary = content.split("\n").map(i =>
    {
        let result = i.replaceAll("\"", "").split(",");
        let copy = [...result];
        copy.shift();
        result = [result[0], [...copy].toString()];
        
        result[1] = result[1].trim();
        result[2] = alphabet(result[0]);
        return result;
    });
    
    dictionary.sort((a, b) =>
    {
        return a[0].localeCompare(b[0]);
    });
})();

const results_ADE = document.getElementById("ADE");
const results_EN = document.getElementById("EN");
document.getElementById("search").addEventListener("input", e => 
{
    const input = e.target.value;
    if(input === "")
    {
        results_ADE.innerHTML = "";
        return;
    }

    const found_ADE = dictionary.filter(i =>
    {   
        return i[0].startsWith(input);
    });
    const found_EN = dictionary.filter(i =>
    {   
        return i[1].startsWith(input);
    });
   
    results_ADE.innerHTML = "<tr><td>LANZH</td><td>EN</td></tr>";
    if(found_ADE.length > 0)
    {
        for(let i = 0; i < found_ADE.length; i++)
        {
            const e = document.createElement("tr");
            e.innerHTML = `<td>${ found_ADE[i][2] }</td><td>${ found_ADE[i][1] }</td>`;
            results_ADE.append(e);
        };
    }

    results_EN.innerHTML = "<tr><td>EN</td><td>LANZH</td></tr>";
    console.log(found_EN);
    
    if(found_EN.length > 0)
    {
        for(let i = 0; i < found_EN.length; i++)
        {
            const e = document.createElement("tr");
            e.innerHTML = `<td>${ found_EN[i][1] }</td><td>${ found_EN[i][2] }</td>`;
            results_EN.append(e);
        };
    }
});