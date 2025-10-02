function alphabet(s)
{
    return s.replaceAll("R", "ʁ")
            .replaceAll("an", "ã")
            .replaceAll("q", "ς")
            .replaceAll("eh", "é")
            .replaceAll("zh", "ʒ")
            .replaceAll("e", "ö")
            .replaceAll("x", "ξ");
}