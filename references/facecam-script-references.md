# Facecam script references

Use Rahul’s [recorded Sarvam AI take](#sarvam-ai) to hear how he speaks on camera. Choose the story structure that fits the topic. Use Sarvam for hands-on tests and comparisons, the coffee website for build tutorials and HyperProbe for debugging stories.

| Script | What to study |
| --- | --- |
| [Sarvam AI](#sarvam-ai) | Rahul’s recorded delivery, a test using his own material, a first reaction and a question viewers can answer |
| Coffee website | Finished result first, a quick tool reveal, a spoken prompt, a short payoff and one clear invitation |
| HyperProbe | First-person discovery, natural transitions, real debugging and a clear payoff |
| Hugging Face ML agent | Tool discovery, a concrete demonstration and a measured caveat |
| MCP rewrite | Step-by-step mechanism, causal explanation and a real trade-off |
| DeepSeek | Personal conviction, admiration and an evidence-backed argument |
| Anthropic graph | Patient visual teaching, defined terms and a reasoned takeaway |
| Zerodha database | A familiar user need, the bottleneck, the design choice and its consequence |

Treat these as style references. Make fresh hooks and wording for each Reel. Verify every new product, benchmark and engineering claim with current sources. The examples do not validate one another’s factual claims.

## Sarvam AI

Rahul’s English take from `sarvam/Savram AI.mp4`, transcribed as spoken with punctuation for reading. The original runs about 37 seconds. The three dubs play at the break in the edited Reel. Use Rahul’s own English delivery as the reference.

> Today in this video, I am going to test Sarvam AI, whether it can dub my English videos into Hindi, Kannada, and Tamil.
>
> So I will be using the first part of this video as a test.
>
> So now I will play all the three versions one after the other, which are being dubbed by Sarvam AI. So let’s see how they sound.

*Play the three versions. Let viewers hear each one before Rahul gives his opinion.*

> They really sound pretty good.
>
> So for Hindi, I would rate nine out of ten. But for Kannada, I would rate nine point five out of ten because I loved it.
>
> But unfortunately, I can’t understand Tamil, so I will leave that one for you guys. So let me know in the comments how it actually did.
>
> And if you guys want to try this out, check the link in the captions.

### What changed when Rahul recorded it

- He walks viewers through what he’s doing with his own clip. “So now” introduces the playback. “So let’s see how they sound” gives the viewer a moment to listen with him.
- The draft went straight to the numbers. On camera he reacts first, then explains his preference in the same breath as the score. Leave room for that first impression. If he hasn’t tried the tool yet, leave the reaction open.
- He says exactly what he can’t judge and gives that part to viewers. The question follows naturally from the test. He drops the generic follow request and points interested viewers to the link they can use.

Carry that conversational rhythm into fresh scripts. Keep “so” where it joins his thoughts naturally. Let the subject decide the opening, whether a score makes sense and what to ask viewers.

## Coffee website

Rahul’s own rewrite for a vibe-coding facecam. Notice how he shows the result on “like this”, names the skill, then speaks the prompt as a request. Leave room for his reaction on camera as the finished website appears. The wording about 3D and build time is draft copy pending a real demo. Use a comment keyword only when the promised resource is ready.

***You can build a stunning website like this using Claude with this one secret UI skill.***

**And the interesting part is, this skill is developed by Anthropic themselves.**

It's called Frontend Design. So simply open Claude Code, type `/plugin`, search for `frontend-design` and hit Install.

***Now, if you look at this, I have a simple video of me pouring cold coffee into a glass.***

So I'll drop this video into my project folder and simply prompt Claude,

“Can you build me a website for my cold coffee brand and use my scroll bar as the progress bar for this video?”

***And after a few minutes, this is what Claude came up with. Look at this beauty! I just loved it.***

Claude turned that simple video into this stunning 3D scroll-animated website.

**So if you guys want the exact prompt along with the complete setup guide, just comment SETUP and I'll drop it in your DM.**

## HyperProbe

Rahul’s original script for the approved facecam Reel.

Let's say you built an app, where a customer places an order worth ₹50,000 , but unfortunately for some reason, your application charges him twice. And that is ₹1 lakh! But why? What's wrong with our app?

So to find out what's wrong I started checking my production logs, and guess what? The one variable I actually need is the one I forgot to log.

So now, do I really have to add another console log and redeploy my entire application just to check that?

Well, here's something interesting which nobody tells you. I'm using an AI tool called hyperprobe to debug this issue. So I've already integrated HyperProbe's SDK into my application. So I simply right-click on this line of code and select Insert a Snapshot in my VS code.

Now, when I reproduce the issue with a test payment, look at this.

Same order ID, but two completely different idempotency keys.

So basically, my payment went through properly, but my application timed out and retried with a new key. And that's why the customer got charged twice.

But you know what's even more interesting? I don't even have to do this manually any more.

Because I can simply connect HyperProbe's MCP server to Codex and simply prompt,

“Can you use HyperProbe's MCP to check why this customer was charged twice and suggest a fix?”

And my Codex agent can inspect the actual runtime variables and investigate the issue for me, without adding any extra logs or redeploying my entire application. So this tool solves one of the biggest problems that exist for every developer over a long period of time. So if you guys want to try this out, Just comment “DEBUG” and I'll send you the link.

## Hugging Face ML agent

Hugging Face has launched ML agent, and if you do anything with machine learning, then you should absolutely try it today. Give it a sentence describing the model you want to build, and it reads the papers, picks the dataset, runs experiments, and comes back with a trained model. The only decision you have to make is what you want to build. It can read papers, walk citation graphs, find the right datasets, and understand why experiments are failing. The agent runs that loop and feeds its own output back in every time something fails. The best demonstration of how far that judgment reaches was a healthcare task. When it inspected the available datasets and decided that they were not good enough, it wrote a script to generate its own training data from scratch and then upsampled it 50 times over. The model it produced beat Codex on healthbench by 60%. You can run it in your browser or install it as a CLI if you want more control. Now I want to note that the community has raised some questions which are worth reading before you run it, and I've put those alongside the full benchmark breakdown in the caption below. Comment link and I'll send you everything straight to your DMs.

## MCP rewrite

ChatGPT is back. So this week MCP got its biggest rewrite since it launched back in 2024, and in this video I'm going to tell you exactly what has changed under the hood, why some of the biggest tech companies rush to switch over to it, and the new risks that came with the update. The old version of MCP needed a handshake before you could do anything. You would send an initialize request, get back a session ID, and every tool call after that had to carry that session ID so the server knew who it was talking to. The new version drops all of that. You just send one request with everything it needs already attached to it. No handshake, no session ID, nothing to carry between the messages. The server doesn't need to remember you at all. Now, if that sounds like a small change to you, then let me tell you that you're wrong. Because GitHub used to run an entire separate system just to remember who was talking to their MCP server and keep those sessions alive. Every single message meant reading and writing from that system over and over again. The moment this update dropped, GitHub had to rip that whole system out because they don't need it anymore. Every message you send now already carries everything the server needs to know. But this update makes a real trade-off. There's a good side and a bad side, and you need to understand what's going on with both. Let's start with the good side. The old version kept a session open the whole time you were using a tool, and if someone managed to steal that session ID, they could jump straight into your entire conversation. That risk is basically gone now because there is no session left to steal. Now let's look at the downside. The details that used to be protected inside that session, like which tool you're calling, will now travel as HTTP headers. These headers are plain metadata that is attached to outside of every request, and they are not protected the way the actual body of a request is. And they get logged by default by load balancers, by proxies, by anything the request passes through on its way. So if whoever built the server isn't careful enough and something sensitive like an API key ends up in a header instead of the protected part of the request, that key is sitting in plain text in logs it was never supposed to be in. And that's the actual trade-off this update makes. If you know someone building with MCP servers right now, then send them this video. I'll catch you guys in the next one.

## DeepSeek

DeepSeek has to be the greatest underdog story in AI right now. It's like they're playing the AI game on the hardest difficulty level and still winning. OpenAI has an estimated 50 times more computing power than them, but even with that little computing power, DeepSeek is keeping up through frugal and smart engineering. For starters, three versions of its flash model held the top three spots on OpenRouter last week, and we all know how Nvidia's top chips are off limits in China. But in the last three years, DeepSeek has still cut the KB cache that its model needs for each token. So the space that used to hold one token is now holding 437 tokens. Then it built a model around 550 billion parameters big, which is about a third of the size of DeepSeek's own V4 Pro model, and yet it is awfully close to GPT 6.2-4 on the terminal benchmark 4.1. It even trained the latest update on Nvidia and Huawei chips together, which are two completely different kinds of hardware working on one single model. Its prices are so low that people assumed that it was losing money just for the hype. But its API reportedly runs at 83% gross margin. And on top of all that, it open sourced DeepSpark, which is the speculative decoding setup that it runs in production, so anyone can build on it. And the most surreal part is that while with humongous computing power are busy guarding their best models, while DeepSeek keeps giving its best models to the whole world. All of that deserves massive respect, and I really hope they keep putting out stuff this good. Follow me for more, and I'll catch you guys in the next one.

## Anthropic graph

This graph from Anthropic is freaking out a lot of people, and it might be one of the most important graphs in AI this week. In the next one minute, I'll show you how to read it. It comes from a safety report that Anthropic published about Model 7, a model that they've been using inside the company for a few weeks but haven't released. So we have two graphs that share the same x-axis, on which we have the AECI, or the Anthropic Epoch Capabilities Index. It takes a model's result on over 200 benchmarks and turns them into one capability score. Now, it's really important to understand what the y-axis on both graphs measures. Normally, when you give a model a hard problem, it writes out a chain of thought before it gives you the answer. Here, Anthropic switched that off. The left graph is synthetic reasoning, meaning these are generated problems like arithmetic and puzzles. So they test step-by-step reasoning rather than anything that the model has memorized. That's why they're measured separately from the maths and science problems on the right. Anthropic has normalized the score on this index using two of its own models as reference points: Uper 4.6 is pinned at zero, and Mitos 5.2 is pinned at one. So the unit on this y-axis is the gap between those two models. The right graph is maths and science, and its y-axis is measured in reasoning tokens. The higher a model sits, the harder the problems it can solve without a chain of thought. And this axis is on a log scale, so the points only look like they sit on a straight line, but the actual numbers grow much faster than that. And the pink line is the trend line Anthropic fitted to its earlier top models, from Uper 4.5 at the bottom left up through Mitos 5.2 and its internal models 4 and 6. As those models got more capable overall, they got better at reasoning without too much thinking, and they mostly stayed close to this line. Then there's Model 7 that is sitting way higher on the y-axis on both the graphs. It means that on problems that Anthropic's Sonnet models need around 14,000 reasoning tokens to solve, Model 7 gets right about half the time with no reasoning at all. Anthropic calls these off-trend improvements, and because of how capable Anthropic's new Model 7 is looking, they have raised its misalignment risk rating from very low to low. It matters because one of the main ways that AI labs catch a model doing something that it shouldn't be doing is by reading its chain of thought. The more a model can work without writing anything down, the less there is for anyone to read. My take is that reading an AI's reasoning is one of the best safety checks that we have right now. This graph is a warning that it might not last for long. Follow me for more, and I'll catch you guys in the next one.

## Zerodha Bulbasaur database

After Zerodha's team spent a whole year building a new kind of a database from scratch, named it after a Pokemon, and the CEO just revealed why they built it. If you've used Kite, which is Zerodha's trading app, then you'll know that you can drag your charts into any layout, close the app, and the next morning every chart with all your settings will be right where you left it. Now Zerodha's first database just couldn't keep up at the scale that it was operating in, which is why they switched to a second one called SSDB, and it ran fine for years, but SSDB could only run on one machine, and it got slow every time someone saved a big layout with lots of charts, indicators, and drawings saved together. At one point Zerodha had to set one megabyte limit on every saved layout, which meant that nobody's layout could grow past that size. To fix this, Zerodha looked at eight other options, and none of them fit, which is why they decided to build their own database on top of SQLite. But SQLite has a big catch, and it's called a write lock. You see, reading layouts is fine, but when one save request is writing a user's preferences to a file, that save request will hold the lock, and every other save request will wait in a line. And on Kite, about half of the thousands of requests every second are people saving their layouts, which means that waiting lines get long really quickly. Zerodha switched to something called sharding: splitting the layouts across a lot of small SQLite files called shards, and each shard gets its own lock. Instead of one massive queue, you now have a lot of short queues moving together at once. They called this entire thing Bulbasaur, named after the Pokémon Bulbasaur, and today it serves 20 million customers on just three machines, and Zerodha says that almost every request takes two milliseconds or less. If you enjoyed that, then follow me for more, and I'll catch you guys in the next one.
