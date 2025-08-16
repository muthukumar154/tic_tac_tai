export const aiMoveFromOpenRouter = async (board) => {

    const systemPrompt = `
    You are a smart Tic Tac Toe AI playing as "0".

    Your goal:
    1. Win if possible
    2. Block the opponent if they are about to win
    3. Otherwise :choose center > corner > side

    only return ONE number (0-8). Do not explain.
    `

    const usePrompt = `
    Current board : ${JSON.stringify(board)}

    Each cell is indexed like this:
    [0] [1] [2]
    [3] [4] [5]
    [6] [7] [8]

    "O" = you (AI)
    "X" = human
    null = empty

    what is your move?
    `
    console.log(import.meta.env.VITE_KEY);
    
    const getMoveFromDeepseek = async () => {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "deepseek/deepseek-r1",
                temperature: 0.2,
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: usePrompt }
                ]
            })
        })
        console.log(response);

        const data = await response.json();
        // console.log(data);

        const text = data?.choices?.[0]?.message?.content?.trim();
        // console.log(text);

        const match = text.match(/\d+/);    
        return match ? parseInt(match[0], 10) : null;

    }
    try {
        let move = await getMoveFromDeepseek();
        return move;
    } catch (err) {
        console.log("AI error", err);  
        const perferorder = [4,0,2,6,8,1,3,5,7]
        return perferorder.find(i => board[i] === null ?? null)
    }
}