
export async function sample003(client) {
    const stream = await client.responses.create({
        model: process.env.OPENAI_API_MODEL,
        input: 'Say "Sheep sleep deep" ten times fast!',
        stream: true,
    });

    for await (const event of stream) {
        console.log(event.delta);
    }
};
