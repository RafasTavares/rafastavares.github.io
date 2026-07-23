---
title: "Validando Cartões e Bandeiras com C#"
description: "Um método simples com regex para validar número de cartão de crédito de acordo com a bandeira."
pubDate: 2016-01-18T19:57:00
lang: pt
translationKey: validando-cartoes-bandeiras-csharp
tags: ["estudos", "dotnet"]
---

Método básico utilizando regex para validação do número do cartão de acordo com a bandeira.

```csharp
private bool ValidarCartao(string numeroCartao, string bandeira)
{
    string nrCartao = numeroCartao.Replace("-", "");
    switch (bandeira.ToUpper())
    {
        case "VISA":
            if (Regex.IsMatch(nrCartao, "^(4)"))
                return nrCartao.Length == 13 || nrCartao.Length == 16;
            break;
        case "MASTERCARD":
            if (Regex.IsMatch(nrCartao, "^(51|52|53|54|55)"))
                return nrCartao.Length == 16;
            break;
        case "AMEX":
            if (Regex.IsMatch(nrCartao, "^(34|37)"))
                return nrCartao.Length == 15;
            break;
        case "DINERS":
            if (Regex.IsMatch(nrCartao, "^(300|301|302|303|304|305|36|38)"))
                return nrCartao.Length == 14;
            break;
    }

    return false;
}
```
