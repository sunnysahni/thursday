// Netlify Function to securely handle OpenAI API calls
exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { userStress } = JSON.parse(event.body);
    
    if (!userStress) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'User stress is required' })
      };
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Generate exactly 10 spooky-themed, Halloween-style task descriptions related to this stress: "${userStress}". Each task should be:
          1. A complete sentence under 50 characters
          2. Spooky/Halloween themed (use words like haunting, cursed, ghostly, phantom, eerie, etc.)
          3. Directly related to the user's stress
          4. Actionable tasks they could actually do
          
          Format as a simple list, one task per line, no numbers or bullets.
          
          Example format:
          Finish the haunting project proposal
          Call the ghostly client about deadlines
          Review the cursed budget reports`
        }],
        max_tokens: 300,
        temperature: 0.8
      })
    });

    if (response.ok) {
      const data = await response.json();
      const generatedTasks = data.choices[0].message.content.trim().split('\n').filter(task => task.trim());
      
      return {
        statusCode: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'POST'
        },
        body: JSON.stringify({ tasks: generatedTasks.slice(0, 10) })
      };
    } else {
      throw new Error('OpenAI API request failed');
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to generate tasks' })
    };
  }
};
