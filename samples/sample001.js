
export async function sample001(client) {
    const response = await client.responses.create({
        model: process.env.OPENAI_API_MODEL,
        instructions: 'Com base no tema informado, me dê uma palavra em inglês. Deve ser um palavra entre as 500 mais usadas da língua inglesa.',
        input: 'futebol'
    });

    console.log(response.output_text);
};
