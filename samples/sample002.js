
export async function sample002(client) {
    const response = await client.chat.completions.create({
        model: process.env.OPENAI_API_MODEL,
        messages: [
            { role: 'developer', content: 'Com base no tema informado, me dê uma palavra em inglês que esteja entre as 50 mais usadas dentro do contexto' },
            { role: 'developer', content: 'O tema será o input do usuário' },
            { role: 'user', content: 'Programação' }
        ],
    });

    console.log(response.choices[0].message.content);
};
