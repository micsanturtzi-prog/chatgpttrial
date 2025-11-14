window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  (function() {
    const player = GetPlayer();

    // Get learner input
    const userEntry = player.GetVar("TextEntry") || "";
    console.log("User entry:", userEntry);

    // Define system prompt
    const systemPrompt = "You are a language coach who helps learners write in conversational English. Provide feedback in under 3 sentences.";
    console.log("System prompt:", systemPrompt);

    // Build payload INSIDE this trigger
    const payload = {
        model: "gpt-4.1-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userEntry }
        ]
    };
    console.log("Payload to Worker:", payload);

    // Send fetch to Cloudflare Worker
    fetch("https://cold-field-6217.micsanturtzi.workers.dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        console.log("Full Worker response:", data);

        // Safely read AI feedback
        let text = "";
        if (data.choices?.[0]?.message?.content) {
            text = data.choices[0].message.content;
        } else if (data.output?.[0]?.content?.[0]?.text) {
            text = data.output[0].content[0].text;
        }

        if (text) {
            player.SetVar("aiResponse", text);
            console.log("AI response set:", text);
        } else {
            console.warn("Unexpected Worker response structure:", data);
        }
    })
    .catch(err => console.error("Fetch error:", err));
})();

}

};
