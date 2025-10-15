
export async function sample004(client) {
    const palavrasConhecidas = [ 'water', 'money', 'dog', 'dumbells', 'brazil' ]
    const response = await client.chat.completions.create({
        model: process.env.OPENAI_API_MODEL,
        messages: [
            { role: 'developer', content: 'Crie uma frase em inglês com a palavra informada pelo usuário' },
            { role: 'developer', content: 'Use uma ou mais palavras conhecidas pelo usuário para criar a frase, além do input do usuário' },
            { role: 'developer', content: `As palavras conhecidas pelo usuário são: ${ palavrasConhecidas.join(', ') }.`},
            { role: 'user', content: 'química' }
        ],
    });

    console.log(response.choices[0].message.content);
};
