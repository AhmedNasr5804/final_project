# F1 History and Future Analysis — Full Presentation Script
### Ahmed Mohamed | NTI Capstone Project | May 2026

---

**[SLIDE 1 — TITLE SLIDE]**

*[Stand at the front. Pause for two seconds before speaking. Make eye contact with the room.]*

Good morning, everyone. My name is Ahmed Mohamed, and I am a data analysis student here at the National Telecommunication Institution. Today, I am proud to present my capstone project — "F1 History and Future Analysis: A Data-Driven Journey Through 70 Years of Formula 1."

*[Gesture toward the screen.]*

Seventy years. Over six hundred and sixty thousand rows of data. Fourteen datasets. One sport that has never stopped evolving.

Formula 1 is not just about fast cars and famous names. It is one of the most data-rich sporting environments in the world. Every lap, every pit stop, every qualifying session — all of it is recorded, and all of it tells a story. My job, over the past several months, was to find that story in the numbers.

What I am going to show you today is a complete, end-to-end data analysis pipeline — from raw, messy Kaggle data all the way to production-quality Power BI dashboards. We go through Python preprocessing, SQL Server schema design, twelve KPI queries, and five audience-specific dashboards.

*[Pause. Smile.]*

I hope by the end of this presentation, you leave not only with an appreciation for Formula 1, but with a clear picture of what a full data analysis project looks like from start to finish. Let us get into it.

---

*[TRANSITION — Click to Slide 2.]*

Speaking of the full picture, let me begin by walking you through the structure of this project.

---

**[SLIDE 2 — PROJECT OVERVIEW]**

*[Point to the three stages on screen as you name each one.]*

This project was built in three stages, and each stage fed directly into the next.

Stage one was Python. This is where I did all of the heavy lifting in terms of preprocessing and exploratory data analysis. I worked with fourteen datasets containing over six hundred and sixty thousand rows total. The goal here was to clean the data, understand its structure, and surface the first wave of insights through visualizations.

Stage two was SQL Server. Once the data was clean, I designed a relational database schema in third normal form — fourteen tables, with proper foreign key constraints and referential integrity. On top of that schema, I wrote twelve KPI queries that answer the most important questions a stakeholder would ask about Formula 1 performance.

Stage three was Power BI. I connected directly to the SQL Server database and built five audience-specific dashboards — each one designed for a different type of user, from a race engineer to a commercial sponsor.

*[Point to the dataset credit at the bottom.]*

The data itself comes from Kaggle — specifically the F1 World Championship dataset published by Rohan Rao, covering the period from 1950 all the way through 2020. It is one of the most comprehensive open-source Formula 1 datasets available, and I am grateful that the community maintains it so well.

So — three stages, one question: what does seventy years of Formula 1 data actually tell us? Let me show you where it all begins.

---

*[TRANSITION — Click to Slide 3.]*

Let us start with the raw material — the dataset itself.

---

**[SLIDE 3 — THE DATASET]**

*[Speak slowly here. Let the numbers land.]*

Fourteen tables. Seventy years. Roughly six hundred and sixty thousand rows of data.

When you first look at this dataset, it is impressive. But when you start working with it, you realize very quickly that impressive does not mean clean. Real-world data never is.

Let me give you a sense of the scale. The circuits table has seventy-seven entries — every track Formula 1 has ever raced on. The drivers table has eight hundred and sixty-one entries — every driver who has ever started a Grand Prix. The races table has one thousand, one hundred and twenty-five entries. The results table — the heart of the dataset — has twenty-six thousand, seven hundred and fifty-nine rows. And then there is the crown jewel: lap_times, with five hundred and eighty-nine thousand and eighty-one individual lap records.

*[Pause for effect.]*

Nearly six hundred thousand laps of Formula 1 data. That is remarkable.

Now, how did I handle the quality issues? I had three core principles. First — I kept meaningful nulls. Not every null is an error. Some nulls carry real information, and I will explain exactly what I mean by that when we get to preprocessing. Second — I dropped URL columns. Every table had a URL field that was completely irrelevant to analysis, so those went. Third — I encoded categorical variables so they would be ready for both SQL and machine learning.

And here is the number I am most proud of: zero rows deleted. Not a single observation was removed from this dataset. Every row was preserved. That is a deliberate choice, and it reflects the principle that data, even imperfect data, has value.

---

*[TRANSITION — Click to Slide 4.]*

So how exactly did I clean the data? Let me walk you through the key preprocessing decisions in Python.

---

**[SLIDE 4 — PYTHON PREPROCESSING HIGHLIGHTS]**

*[Speak with technical confidence here. This slide shows depth of understanding.]*

This slide is one of the most important in the presentation, because the decisions I made here affected every single analysis that came after. Let me walk you through them one by one.

The first decision — and arguably the most important — was handling the backslash-N sentinel value. In the raw Kaggle data, missing values are not represented as blanks or NaN — they are represented as the two characters backslash and N. This is a MySQL and Kaggle convention. If you do not know that, and you try to load the data directly, Python will read those as actual string values, and your entire analysis will be corrupted. I caught this early and wrote a preprocessing step to convert every instance of backslash-N to a proper NaN before any other processing happened.

*[Pause.]*

The second decision involved the drivers table. Drivers have a permanent number and a short code — like HAM for Hamilton, or VER for Verstappen. But permanent driver numbers were only introduced in 2014. Before that, drivers were assigned new numbers each season. So if a driver raced in 1965, they will have a null in the number column. I kept those nulls. Replacing them with zeros or placeholders would have been misleading.

Third — in the results table, a null in the position column does not mean the data is missing. It means the driver did not finish the race. DNF. Did Not Finish. I preserved those nulls and created a companion finished flag — a binary zero or one — so analysts can filter on completion status without losing the original context.

Fourth — qualifying. In modern Formula 1, qualifying has three segments: Q1, Q2, and Q3. If a driver is eliminated in Q1, they will have nulls in the Q2 and Q3 columns. That is not missing data. That is correct data. I flagged those nulls as "correctly eliminated" so no one would accidentally impute values that should not exist.

Fifth — pit stops. I performed a range check on pit stop durations. Any stop under one second or over six hundred seconds is physically impossible, so I flagged those as suspect values rather than deleting them.

And the result of all of this? All fourteen tables saved to the clean data folder. Zero rows deleted. The data is intact, trustworthy, and ready for analysis.

---

*[TRANSITION — Click to Slide 5.]*

Now let us get into the exploratory data analysis. I am going to walk you through eight key EDA findings, and I want you to notice how each one tells a different part of the same story.

---

**[SLIDE 5 — EDA: SEASON GROWTH]**

*[Point to the figure — races per year over time.]*

The first thing I looked at was the simplest: how has the Formula 1 calendar grown over time?

In 1950, the very first Formula 1 World Championship season consisted of seven races. Seven. The season fit inside a few weekends. Today, the calendar runs to seventeen, eighteen, even twenty-three races in a single year.

*[Trace the upward trend on the figure.]*

What you see in this chart is not just growth — it is relentless, uninterrupted growth. There was never a decade where the sport shrank. Every decade, the calendar got longer. And that trajectory tells you something very important: Formula 1 is not a sport in decline. It is a sport that has been expanding for seventy consecutive years.

From a data perspective, this growth has a very practical implication. When you compare drivers or teams across eras, you have to normalize for calendar size. A driver who scored two hundred points in a twelve-race season is not directly comparable to a driver who scored two hundred points in a twenty-two-race season. That context matters, and I accounted for it throughout the analysis.

The insight I want you to take from this slide is simple: the sport never stopped growing, and the data reflects that at every level.

---

*[TRANSITION — Click to Slide 6.]*

But growth is not just about the number of races. One of the most fascinating trends I found was about what happens during those races — specifically, how often they end in failure.

---

**[SLIDE 6 — EDA: RELIABILITY REVOLUTION]**

*[Pause before stating the opening statistic.]*

In the 1950s, more than half of all race starts ended in a mechanical failure. More than fifty percent. If you entered a Formula 1 race in 1950, the odds were against you even finishing.

*[Let that land. Then continue.]*

Look at this chart. The DNF rate — Did Not Finish rate — was above fifty percent in the early decades. Engines exploded. Gearboxes seized. Tires failed catastrophically. The cars were extraordinarily fast and extraordinarily fragile.

Now look at the modern era. By 2020, the DNF rate has dropped to below twenty percent. And if you look at recent seasons, it is approaching ten percent for reliability-related failures specifically.

This is what I call the Reliability Revolution. It is, in my view, Formula 1's greatest engineering achievement. Not the aerodynamics, not the hybrid power units — the simple fact that modern F1 cars almost always finish what they start.

And this has a cascading effect on every other part of the analysis. When cars rarely fail, strategy matters more. Pit stop timing matters more. Qualifying position matters more. The reduction in mechanical chaos has made Formula 1 a purer test of preparation and strategy than it has ever been.

If you only take one insight from the EDA section of this project, let it be this one: engineering reliability transformed the sport fundamentally.

---

*[TRANSITION — Click to Slide 7.]*

So if reliability is less of a factor, what determines who wins? Let us look at where you start.

---

**[SLIDE 7 — EDA: GRID POSITION VS FINISH]**

*[Reference the heatmap or scatter plot on screen.]*

One of the questions I was most curious about going into this project was: how much does your starting grid position actually matter?

The answer, it turns out, is: quite a lot — but not absolutely.

I calculated the correlation between grid position and finishing position across the entire dataset. The Pearson correlation coefficient is 0.43. For those who may not be familiar with what that means — a correlation of 1.0 would mean grid position perfectly predicts the finish. A correlation of zero would mean they are completely unrelated. At 0.43, we are looking at a moderate but meaningful relationship.

*[Point to the relevant part of the visual.]*

More specifically — the pole position to race win conversion rate is forty-one percent. That means that roughly four out of every ten races are won by the driver who started on pole. That is the single highest win probability for any starting position, but it also means that six out of ten times, someone else wins despite not starting at the front.

What does this tell us? It tells us that qualifying is important, but it is not destiny. Strategy, tire management, weather, pit stop timing, safety cars — all of these can overturn a grid position advantage. Formula 1 is not decided on Saturday afternoon. It is decided over the full two hours of the race.

This finding became a foundation for several of the KPI queries I designed in SQL, particularly the pole-to-win conversion analysis which I will show you shortly.

---

*[TRANSITION — Click to Slide 8.]*

Let us talk about the human side of the data — the drivers who have defined the sport.

---

**[SLIDE 8 — EDA: DRIVER CHAMPIONS]**

*[Speak with some energy here. This is a crowd-pleasing slide.]*

Eight hundred and sixty-one drivers have started a Formula 1 Grand Prix since 1950. Of those, a much smaller number have ever won a race. An even smaller number have ever won a championship. And then there are two men who sit in a category entirely their own.

*[Point to Hamilton and Schumacher on the chart.]*

Lewis Hamilton and Michael Schumacher. Seven World Championships each. No one else in the history of the sport has won more than five.

What is extraordinary about this number is not just that they both reached seven — it is that they reached seven in completely different eras, with completely different cars, against completely different competition. Schumacher dominated the early 2000s with Ferrari in an era of traction control and V10 engines. Hamilton dominated from 2014 onward with Mercedes in the hybrid turbo era.

*[Pause.]*

The data cannot tell you who is the greatest of all time. That debate will never be settled, and honestly, it should not be — because it is one of the most interesting conversations in sport. But what the data does tell you is that both of these men performed at a level that is statistically unlike any other driver in history, measured by wins, podiums, poles, fastest laps, and championship margins.

The GOAT debate is real, it is unresolved, and the numbers support both sides.

---

*[TRANSITION — Click to Slide 9.]*

But here is something that often gets overlooked in the GOAT debate — the role of the car. Let me show you what the data says about constructor dominance.

---

**[SLIDE 9 — EDA: CONSTRUCTOR DOMINANCE]**

*[Speak this next statistic clearly and slowly.]*

In more than eighty percent of Formula 1 seasons, the driver who won the World Championship and the constructor who won the Constructors' Championship came from the same team.

*[Pause.]*

Read that again. Eighty percent. That means that in the vast majority of seasons, whoever builds the fastest car wins everything. Both titles. In the same year.

*[Reference the chart.]*

Look at this trend over time. You can see the dominant teams shift — Ferrari in the 1970s and 2000s, Williams in the late 1980s and early 1990s, McLaren in between, Red Bull in the early 2010s, Mercedes from 2014 to 2021, and Red Bull again from 2022 onward.

The pattern is always the same: one team builds a car that is significantly better than everyone else's, and they win until the regulations change enough to level the playing field — or until a competitor catches up.

This is the single most important structural insight in the entire dataset. Formula 1 is, fundamentally, an engineering sport. The driver matters — but the car matters more. And the data proves it.

This is not a criticism of the sport. It is a description of what Formula 1 actually is: the pinnacle of automotive engineering, where the fastest engineers usually beat the fastest drivers.

---

*[TRANSITION — Click to Slide 10.]*

And speaking of engineering — let us look at what the cars are actually capable of now compared to when this all started.

---

**[SLIDE 10 — EDA: SPEED EVOLUTION]**

*[This is a wow-factor slide. Let the numbers speak.]*

Since 1950, average lap times at circuits where historical records exist have dropped by more than thirty seconds per lap.

Thirty seconds. That is not a small improvement. That is the difference between a competitive lap and a lap that would not qualify at all in the modern era. A car from 1970 racing against a car from 2020 would be lapped — repeatedly — before the race was halfway done.

*[Reference the chart showing fastest lap times by year declining.]*

What drove this? A combination of everything. Better aerodynamics — downforce went from essentially zero to levels that create more grip than gravity alone could provide. Better tires — decades of development that transformed rubber from a consumable into a performance variable. Better engines — from naturally aspirated V8s and V10s producing eight hundred horsepower, to today's hybrid power units producing over a thousand horsepower from a 1.6-liter turbocharged engine.

And better data. Modern F1 cars generate over a gigabyte of telemetry data per lap. Every sensor reading, every aerodynamic measurement, every millisecond of driver input is captured and analyzed in real time. The speed improvements you see in this chart are, in large part, a product of data analysis — the same discipline we are in right now.

The sport has never been faster, and the data makes that undeniably clear.

---

*[TRANSITION — Click to Slide 11.]*

Speed is one dimension. But in modern Formula 1, the pit stop has become its own competitive battlefield.

---

**[SLIDE 11 — EDA: PIT STOP STRATEGY]**

*[Speak with enthusiasm here — this is a genuinely remarkable data story.]*

When pit stop data was first introduced into the Formula 1 records in 2011, the average pit stop duration — from the moment the car crossed the white line into the pit box to the moment it left — was approximately sixty seconds.

By 2019, that average had dropped to twenty-five seconds.

*[Pause. Let people process that.]*

And the record? One point eight eight seconds. Red Bull Racing, 2019 Brazilian Grand Prix. In less than two seconds, four tires were removed and four fresh tires were fitted. That requires a crew of twenty-plus people to execute in perfect synchronization, trained to a precision that is almost beyond belief.

*[Reference the duration analysis chart.]*

What this chart shows is not just athletic performance — it is industrial process optimization applied to a motorsport context. Teams studied every microsecond of the pit stop. They redesigned wheel guns, redesigned jack positions, redesigned how crew members position themselves. They used video analysis, motion capture, and — yes — data analysis to shave hundredths of a second off each component of the stop.

And why does it matter so much? Because in a sport where races can be decided by less than a second, a half-second advantage in the pit lane can be the difference between winning and losing. The pit stop is no longer a service interval. It is a weapon.

---

*[TRANSITION — Click to Slide 12.]*

Now here is an insight I did not fully expect before I started the analysis — the home race advantage.

---

**[SLIDE 12 — EDA: HOME ADVANTAGE]**

*[Sound genuinely curious and engaged here.]*

Does it help to race in your home country? Intuitively, you might say yes — the crowd support, the emotional energy, the familiar surroundings. But intuition is not analysis. So I ran the numbers.

And the answer is: yes, it absolutely helps — and by a measurable, statistically meaningful margin.

Drivers racing at their home Grand Prix score approximately eighteen percent more points on average compared to their season baseline. Their win rate at home circuits is approximately twelve percent higher than their away circuit win rate.

*[Reference the chart.]*

Now, I want to be careful here about causation. We are not saying the crowd noise makes the driver faster. What we are likely capturing is a combination of factors — drivers tend to be more motivated at home races, teams often bring upgraded components to showcase at their home events, and sponsors invest more in home race weekends. All of that flows through to performance.

But the number is real. Eighteen percent more points. Twelve percent higher win rate. Whatever the mechanism, home circuits are genuinely favorable environments for drivers.

This finding fed directly into KPI Query 8, where I analyzed win rates by nationality and circuit combination — and you will see some fascinating patterns when we get to that slide.

---

*[TRANSITION — Click to Slide 13.]*

Alright. We have done Python. We have done EDA. Now let us move to the second stage of the project: SQL Server.

---

**[SLIDE 13 — SQL SCHEMA DESIGN]**

*[Shift your posture slightly. This is a technical deep dive. Speak with authority.]*

After cleaning all fourteen datasets in Python and saving them to the clean data folder, I imported everything into SQL Server and designed a relational database schema from scratch.

The schema is in Third Normal Form — which means no redundant data, no transitive dependencies, every non-key attribute depends only on the primary key. This is the standard for production database design, and I held myself to that standard throughout.

*[Point to the structure on screen.]*

The schema has two layers: dimension tables and fact tables.

The dimension tables are the reference data that does not change often — seasons, circuits, constructors, drivers, and the status lookup table that maps status codes like "Finished," "Engine," and "Accident" to their human-readable meanings.

The fact tables are where the action happens — races, results, standings, qualifying, lap_times, pit_stops, and sprint_results. These tables have foreign key constraints that reference the dimension tables, enforcing referential integrity across the entire database. You cannot insert a race result for a driver who does not exist in the drivers table. You cannot record a lap time for a circuit that is not in the circuits table. The database enforces its own correctness.

*[Pause.]*

I also want to highlight the import order, because this matters in practice. When you have foreign key constraints, you must import tables in the correct sequence. Seasons must exist before circuits can reference them. Circuits and drivers must exist before races can reference them. And so on, all the way down to sprint_results, which depends on nearly everything else.

Getting that order right the first time required careful planning — and it is one of those details that separates a well-designed database from one that causes problems the moment you start loading data.

---

*[TRANSITION — Click to Slide 14.]*

With the schema in place, I wrote twelve KPI queries. Let me give you the full map before we dive into each one.

---

**[SLIDE 14 — SQL: 12 CRITICAL KPI QUERIES]**

*[Read through the list deliberately, giving each KPI a moment.]*

Twelve queries. Each one answers a specific business or analytical question that a Formula 1 stakeholder would actually care about.

On the left: KPI 1 is the All-Time Driver Rankings — a cumulative leaderboard across the entire history of the sport. KPI 2 is the Champion Per Season — who won, by how much, and what that margin tells us about competitiveness. KPI 3 is the Constructor Championship History — which teams have dominated and when. KPI 4 is the DNF Rate by Year — tracking reliability across seven decades. KPI 5 is Pole-to-Win Conversion — how predictive qualifying actually is. KPI 6 is Pit Stop Efficiency — tracking the evolution of the fastest pit crews.

On the right: KPI 7 is the Constructor Multi-Metric view — points, wins, podiums, poles, and average points per entry in a single comprehensive query. KPI 8 is Home Race Advantage — quantifying the nationality-circuit interaction. KPI 9 is Fastest Lap Records by Circuit — where in the world Formula 1 is fastest. KPI 10 is the Driver Consistency Score — a composite metric that captures reliability as well as raw speed. KPI 11 is the Season Competitiveness Index — measuring how close championship battles actually were. And KPI 12 is Race Wins by Nationality per Decade — tracking which countries dominate the sport across eras.

*[Smile.]*

Each of these queries is between ten and forty lines of SQL, using window functions, CTEs, conditional aggregation, and joins across multiple tables. Let me walk you through the highlights.

---

*[TRANSITION — Click to Slide 15.]*

Starting with the question everyone asks first — who is the greatest driver of all time, by the numbers?

---

**[SLIDE 15 — KPI 01: ALL-TIME DRIVER RANKINGS]**

*[Reference the table on screen.]*

KPI 1 is the all-time driver leaderboard. I ranked every driver in Formula 1 history by four metrics: total championship points, total race wins, total podiums, and total pole positions.

Let me walk you through the top three.

Lewis Hamilton: four thousand, seven hundred and twenty point five championship points. One hundred and three race wins. The only driver in history to reach triple digits in victories. Two hundred and sixty-two podiums. One hundred and four pole positions. By every measurable metric, Hamilton's career statistics are the most dominant in the history of the sport.

Michael Schumacher comes second by total wins — ninety-one — but his points total is lower because he competed in an era with a different points scoring system. Under the modern scoring system, Schumacher's titles and dominance would almost certainly have produced a higher cumulative points total. Context matters.

Sebastian Vettel is third in wins with fifty-three, and his career total of three thousand and ninety-eight points reflects both his dominance with Red Bull from 2010 to 2013 and his later, less successful years with Ferrari.

*[Pause.]*

What I found fascinating about building this query is that it forced me to confront the era problem directly. How do you compare a driver who raced in a field of thirty cars in 1960 to a driver who races in a field of twenty today? You cannot do it perfectly. But you can do it transparently — and that is what this ranking does.

---

*[TRANSITION — Click to Slide 16.]*

Beyond career totals, I wanted to look at each individual season's championship battle.

---

**[SLIDE 16 — KPI 02: WORLD CHAMPIONS PER SEASON 1950–2024]**

*[Gesture toward the two-panel table.]*

KPI 2 maps every World Drivers' Champion from 1950 to 2024. For each season, I captured the champion's name, nationality, total points, total wins, and — crucially — the winning margin over the runner-up.

That last column — the margin — is what makes this table so interesting.

Some seasons were decided by a single point. The 2008 championship, for example, was decided on the final lap of the final race of the season, with Hamilton clinching the title by one point over Felipe Massa. One point, after nineteen races.

Other seasons were not even contests. In 2023, Max Verstappen won the championship with six races still remaining on the calendar, finishing with the highest single-season points total ever recorded. The margin was not close. It was historic.

When you look at both extremes in the same table, you get a complete picture of the sport's competitive history. Sometimes Formula 1 produces the tightest, most dramatic championships imaginable. Sometimes one team and one driver are simply in a different category from everyone else. Both of those realities are captured here, season by season, for seventy-four years.

---

*[TRANSITION — Click to Slide 17.]*

The driver championship tells one story. The constructor championship tells another — and in some ways, a more important one.

---

**[SLIDE 17 — KPI 03: CONSTRUCTOR CHAMPIONS PER SEASON 1958–2024]**

*[Reference the table and speak with clear, confident delivery.]*

The Constructors' Championship was introduced in 1958, eight years after the Drivers' Championship. And it has been just as competitive — and just as dominated by eras of single-team supremacy.

What this table reveals is a succession of engineering dynasties.

Ferrari appears more times than any other team across the full history of the championship. They are the most successful constructor in the sport's history, and their presence in this table spans multiple decades.

Then look at the 2010 to 2013 block — Red Bull Racing, four consecutive constructor titles, alongside Vettel's four consecutive driver titles. An almost perfect correlation.

Then Mercedes, 2014 to 2021. Eight consecutive constructor titles. An unprecedented run of dominance enabled by their superior hybrid power unit technology, which they developed at a time when the other manufacturers were still catching up.

And then Red Bull again from 2022 onward, with Verstappen driving cars that were, at their peak in 2023, arguably the most dominant in the sport's modern history.

*[Pause.]*

The pattern is clear. Dominance comes in cycles. Regulations change, the competitive order reshuffles, a new dominant team emerges, and the cycle begins again. That is Formula 1's structural rhythm, and this table makes it visible across sixty-six years of history.

---

*[TRANSITION — Click to Slide 18.]*

Let us go back to one of the most important engineering stories in the data — reliability.

---

**[SLIDE 18 — KPI 04: DNF RATE TREND]**

*[Point to the red highlights in the table for the 1950s rows.]*

KPI 4 calculates the Did Not Finish rate for every season from 1950 to the present.

The cells highlighted in red are the seasons where the DNF rate was fifty percent or higher. You can see immediately that the 1950s are almost entirely red. In those years, entering a Formula 1 race was almost a coin flip between finishing and retiring with a mechanical failure — and that is before we even account for the safety record of the era, which was, frankly, devastating.

*[Move to the lower part of the table.]*

Now look at the modern era. The red disappears. By the late 1990s, DNF rates are consistently below thirty percent. By the 2010s, they are below twenty percent. And if you isolate mechanical DNFs — removing accidents and driver errors — the reliability rate is even more impressive.

What drove this transformation? Better materials. Computerized engine management systems. Finite element analysis in structural design. And — I say this as a data analyst — better telemetry. Teams now monitor hundreds of parameters in real time during a race. If an engine temperature starts trending in the wrong direction, the team calls the driver in or adjusts the engine mode before a failure occurs. Data analysis literally prevents mechanical failure.

This table is not just a historical record. It is a testament to what happens when engineering and data come together over decades of iteration.

---

*[TRANSITION — Click to Slide 19.]*

Now let us talk about qualifying — and whether starting at the front actually translates to winning at the end.

---

**[SLIDE 19 — KPI 05: POLE-TO-WIN CONVERSION RATE]**

*[Reference the two-panel table spanning 1994 to 2024.]*

KPI 5 answers the question: if you start on pole position, what are the odds you win the race?

The overall average across the dataset is approximately forty-seven percent. Nearly one in two pole positions converts to a race win. That is a significant advantage — but it also means that more than half the time, someone else wins despite not starting at the front.

*[Point to the 2023 entry.]*

The highest single-season pole-to-win conversion rate in the dataset? 2023, at sixty-eight point two percent. And that is almost entirely the Verstappen-Red Bull effect. In that season, when Red Bull qualified on pole, they almost always won. Their car was fast enough in qualifying and dominant enough in the race that the two were nearly inseparable.

*[Contrast with other years.]*

Compare that to seasons where the pole-to-win rate drops to thirty or thirty-five percent — those tend to be seasons with more strategic variability, more safety car periods, or more competitive midfield teams capable of capitalizing on chaotic races.

What this query tells us, ultimately, is that qualifying matters — a lot — but it is not the whole story. And understanding when pole position is decisive versus when it is not is one of the most important analytical questions in race strategy.

---

*[TRANSITION — Click to Slide 20.]*

Strategy does not just mean qualifying. Let us talk about what happens when the cars come in for new tires.

---

**[SLIDE 20 — KPI 06: PIT STOP DURATION BY SEASON 2011–2024]**

*[Speak with precision and enthusiasm.]*

KPI 6 tracks pit stop performance from 2011, when the data begins, through to the present.

The trend line here is one of the clearest in the entire dataset: pit stop times go down, and they go down consistently. From an average of around twenty-three to twenty-five seconds for a routine tire change in the early part of the dataset, teams have pushed that number lower almost every year.

*[Pause for the record.]*

And then there is that number: one point eight eight seconds. Red Bull Racing, 2019 Brazilian Grand Prix. I want you to think about what happens in one point eight eight seconds. You blink. You exhale. And four wheel changes have been completed by a coordinated crew of over twenty people, each of whom has a specific, precisely timed role.

*[Reflective tone.]*

What I find most interesting about this KPI is what it reveals about the nature of competition in Formula 1. When the cars are as sophisticated as they are — when the gaps between the top teams are measured in tenths of a second per lap — the pit lane becomes a place where championships can be won or lost. The teams that invested in pit stop training, pit stop data analysis, and process optimization gained a measurable competitive edge.

This is data analysis applied to athletic performance. And the results speak for themselves.

---

*[TRANSITION — Click to Slide 21.]*

Let us zoom out and look at constructor performance from a multi-dimensional perspective.

---

**[SLIDE 21 — KPI 07: TOP CONSTRUCTOR SEASON PERFORMANCES]**

*[Reference the multi-metric table.]*

KPI 7 builds a comprehensive view of constructor performance by combining five metrics into a single ranked table: total points, race wins, podiums, pole positions, and average points per entry.

That last metric — average points per entry — is particularly important because it normalizes for the number of cars and races. A team that scored five hundred points with two cars in a twenty-two-race season is performing differently than a team that scored five hundred points with two cars in a fourteen-race season.

*[Point to Red Bull 2023.]*

The top of this table is dominated by Red Bull 2023, and for good reason. By almost every metric — wins, podiums, poles, points per entry — the 2023 Red Bull was the most dominant constructor season in the modern era. They won nineteen of twenty-two races. Their average points per entry was extraordinary.

*[Step back.]*

But what I want you to notice is the diversity in the rest of the table. Mercedes years. Ferrari years. Earlier Red Bull years. This is not a table where one team appears every time. It is a table that reflects genuine shifts in competitive balance — engineering cycles playing out over seasons and decades.

Multi-metric analysis matters here because it prevents you from drawing the wrong conclusion from a single number. A team can win a lot of races without being the most consistent. Another team can be consistently excellent without having the most wins. This query captures all of it.

---

*[TRANSITION — Click to Slide 22.]*

Now let us revisit that home advantage finding from EDA, this time with the full SQL treatment.

---

**[SLIDE 22 — KPI 08: WIN RATE BY NATIONALITY AND CIRCUIT]**

*[Reference the top fifteen combinations table.]*

KPI 8 is one of the most analytically interesting queries in the project. I calculated win rates for every combination of driver nationality and circuit, then ranked the top fifteen combinations where the effect is strongest.

The headline finding — and it is a striking one — is Dutch drivers at the Dutch Grand Prix circuit in Zandvoort. The win rate there is among the highest in the table. Nearly half of all races at that circuit, in the seasons where it appears in the data, have been won by a Dutch driver.

*[Smile.]*

And I think we all know who is responsible for that particular statistic. Max Verstappen's dominance at his home race has been absolute in recent seasons, and the data captures it perfectly.

But the broader pattern is consistent: drivers tend to overperform at their home circuits across multiple nationalities. British drivers at Silverstone. German drivers at Hockenheim and the Nürburgring. Brazilian drivers at Interlagos. The effect is real, it is measurable, and this query makes it visible.

The practical implication for a race strategist is clear: when you are facing a driver at their home circuit, factor in that they will likely be pushing harder than usual. Plan your strategy accordingly.

---

*[TRANSITION — Click to Slide 23.]*

Speed matters at every track — but some tracks are faster than others.

---

**[SLIDE 23 — KPI 09: FASTEST LAP RECORDS BY CIRCUIT]**

*[Reference the top fifteen fastest circuits table.]*

KPI 9 takes the fastest lap ever recorded at each circuit and ranks the top fifteen globally.

At the top of the list is Monza — the Temple of Speed, as Italian fans call it. Monza's long straights and minimal chicane-based cornering make it uniquely fast. The fastest laps recorded there are consistently among the quickest in the sport.

*[Note the trend.]*

What is also interesting about this table is the year column. In almost every case, the fastest lap at a given circuit was set recently — within the last five to ten years. Not in the V10 era of the early 2000s, which many fans consider the peak of raw engine power. The modern hybrid turbo cars, despite their complexity and the grip limitations of modern tires, are simply faster than anything that came before them.

The data contradicts a popular assumption. People remember the V10 era as the fastest era. But when you look at the lap time records, the fastest cars are the ones racing right now.

That is what data does. It challenges assumptions. It replaces nostalgia with fact.

---

*[TRANSITION — Click to Slide 24.]*

Raw speed is one dimension of driver quality. But consistency — showing up, finishing races, scoring points — is just as important.

---

**[SLIDE 24 — KPI 10: DRIVER CONSISTENCY SCORE]**

*[Speak with methodological confidence here.]*

KPI 10 is one of my favorite queries in the entire project, because it required me to design a metric from scratch.

The Driver Consistency Score is a composite metric calculated as: average points per race, plus the top ten finish percentage, plus the podium percentage, minus the DNF percentage. Each component captures a different dimension of consistency. A driver who scores points regularly, finishes in the top ten frequently, reaches the podium often, and rarely fails to finish — that driver gets a high consistency score.

*[Specify the minimum threshold.]*

I applied a minimum threshold of fifty career races to filter out drivers with small sample sizes. We want this to be a meaningful comparison, not a ranking where someone who raced five times in their career appears at the top.

The result? Hamilton leads the consistency ranking, as you might expect. But what is interesting is who sits below him. Some names that casual fans might not immediately think of as the "most consistent" drivers in history — but the data backs it up.

*[Pause.]*

This metric also illustrates something important about what it means to be an elite Formula 1 driver. Winning is great. But showing up, finishing, and scoring points race after race, season after season — that consistency is what separates great careers from merely successful ones.

---

*[TRANSITION — Click to Slide 25.]*

Let us broaden out now and look at the global picture — which countries have produced the winners?

---

**[SLIDE 25 — KPI 12: RACE WINS BY NATIONALITY PER DECADE]**

*[Reference the decade-by-decade breakdown table.]*

KPI 12 tracks race wins by driver nationality, grouped by decade, from the 1950s through the 2020s.

The headline finding is clear and consistent: British drivers lead the all-time win count across seven decades. One hundred and seventy British drivers have competed in Formula 1 — more than any other nationality — and they have accumulated more wins than any other nationality. Stirling Moss, Jim Clark, Jackie Stewart, Nigel Mansell, Damon Hill, Jenson Button, and Lewis Hamilton — Britain has produced Formula 1 champions in almost every era.

*[Point to the 2000s column.]*

But look at the 2000s. The German surge is unmistakable. Michael Schumacher won five consecutive championships between 2000 and 2004. Then Sebastian Vettel won four from 2010 to 2013. German drivers accumulated wins at a rate in that period that was extraordinary.

*[Point to the 2020s column.]*

And now look at the emerging trend in the 2020s. Dutch drivers appearing with increasing frequency. Max Verstappen's rise is not just a racing story — it is a data story. A small country that had never produced a World Champion is now producing the most dominant driver in the current era.

Formula 1's geography is shifting. The data is picking it up in real time.

---

*[TRANSITION — Click to Slide 26.]*

Now we reach the final stage of the project: Power BI.

---

**[SLIDE 26 — POWER BI: 5 AUDIENCE-SPECIFIC DASHBOARDS]**

*[Speak with purpose and clarity. This slide demonstrates the practical application of everything that came before.]*

One of the principles I held throughout this project is that data analysis is only valuable when it reaches the right audience in the right format. The same data means different things to different people. A race engineer and a commercial sponsor are not interested in the same metrics. A fan and an FIA regulator do not need the same visualization.

So I built five audience-specific dashboards in Power BI, each one designed with a specific user in mind.

Dashboard one is the Executive Overview. Designed for senior management, FIA officials, and broadcasters. It gives a high-level picture of the sport — championship results, historical trends, audience-friendly statistics.

Dashboard two is the Driver Performance Dashboard. For analysts, sports media, and fans. Deep-dive driver comparisons, consistency scores, era-adjusted rankings.

Dashboard three is Sponsor Intelligence. This one serves commercial sponsors and investors. It shows which teams, drivers, and circuits have the highest visibility, the highest win rates, and the strongest brand associations.

Dashboard four is Technical and Strategy. Designed for race engineers and strategists — pit stop data, lap time analysis, tire strategy patterns, reliability metrics.

And dashboard five is Global Reach. Designed for the commercial rights holders and broadcasters — which nationalities are growing, which circuits are gaining viewers, which markets are emerging.

*[Pause.]*

Every one of these dashboards connects directly to the SQL Server database I designed. They pull live data, they update automatically, and they are built to serve real business decisions — not just academic exercises.

---

*[TRANSITION — Click to Slide 27.]*

Let me now pull together the five most important insights from this entire project.

---

**[SLIDE 27 — KEY INSIGHTS SUMMARY]**

*[Speak slowly and deliberately. These are the takeaways.]*

Five insights. These are the conclusions I want you to remember when you walk out of this room.

*[Count them clearly, one by one.]*

First: Engineering reliability is Formula 1's greatest achievement. The DNF rate has dropped from over fifty percent in the 1950s to under twenty percent today. That transformation did not happen by accident. It happened through decades of engineering innovation, data analysis, and continuous improvement.

Second: Qualifying matters — but strategy wins races. Pole position converts to a race win forty-one percent of the time. That is significant. But it also means fifty-nine percent of the time, the race is won by someone who did not start at the front. Tires, pit stop timing, weather, safety cars — strategy decides most races.

Third: Formula 1 is an engineering sport, not just a driver sport. In more than eighty percent of seasons, the same team wins both championships. If you want to understand who wins in Formula 1, study the cars before you study the drivers.

Fourth: British drivers lead the all-time nationality rankings with one hundred and seventy drivers and more wins than any other country. Europe still dominates the sport's competitive landscape — but the Dutch emergence in the 2020s is a signal that this is changing.

Fifth: The Formula 1 calendar has grown from seven races in 1950 to over seventeen in 2020. The sport's commercial expansion has been relentless, global, and data-driven. It shows no signs of stopping.

*[Pause. Look at the room.]*

These are not opinions. These are conclusions derived from six hundred and sixty thousand rows of data, processed through Python, structured in SQL, and visualized in Power BI.

---

*[TRANSITION — Click to Slide 28.]*

Which brings me to the final analytical section — what comes next.

---

**[SLIDE 28 — CONCLUSION AND FUTURE WORK]**

*[Speak reflectively and with genuine conviction.]*

Let me start with the conclusion, because I think it deserves to stand on its own.

Seventy years of Formula 1 data reveals that this sport is driven by engineering, not just talent. Reliability, speed, and strategy — all of them measurable, all of them analyzable — define who wins. The fastest driver in the slowest car does not win championships. The sport rewards preparation, precision, and process. And those are values that data analysis was built to serve.

*[Shift tone to forward-looking.]*

But this project is not finished. It is a foundation. And I have a clear roadmap for where it goes next.

The most immediate next step is extending the dataset to 2024 using the Ergast API. The Ergast API provides F1 data in JSON format going all the way through the current season, and integrating it would bring this analysis fully up to date.

Second, I want to apply time-series forecasting — specifically ARIMA or Facebook's Prophet model — to predict season-level championship points trajectories. Can we predict, midway through a season, who is going to win the championship? That is a genuinely useful model.

Third, I want to build a driver value model using survival analysis — specifically, modeling driver career longevity and performance degradation as a function of age, team, and car quality. Which drivers outperform their machinery? Which ones underperform it?

And fourth — FastF1. FastF1 is a Python library that provides access to official Formula 1 telemetry data. Lap-by-lap throttle position, brake pressure, steering angle, tire temperature. If this project represents the macro level of F1 analysis, FastF1 opens the door to physics-level micro analysis. That is where this goes next.

*[Pause.]*

The data exists. The tools exist. The only limit is time — and I plan to keep going.

---

*[TRANSITION — Click to Slide 29.]*

And that brings me to the end. Let me close properly.

---

**[SLIDE 29 — THANK YOU / Q&A]**

*[Stand straight. Speak warmly but confidently. Make eye contact with the room.]*

That is the F1 History and Future Analysis project — from raw Kaggle data to six hundred and sixty thousand rows of cleaned, structured, analyzed, and visualized insights about one of the world's most data-rich sports.

I want to take a moment to thank the National Telecommunication Institution for providing the environment, the curriculum, and the instructors who made this project possible. This capstone is a direct product of everything I have learned in this program — Python, SQL, Power BI, and the analytical mindset that ties all of them together.

*[Slight pause.]*

I also want to acknowledge what this project taught me beyond the technical skills. It taught me that data analysis is not about running queries and making charts. It is about asking the right questions, being honest about what the data can and cannot tell you, and communicating findings in a way that creates genuine value for a real audience.

Formula 1 gave me the perfect dataset to practice all of that. Seventy years of history. Hundreds of drivers. Thousands of races. And six hundred and sixty thousand individual moments of human and mechanical performance — each one a data point, each one part of the story.

*[Final beat. Smile.]*

I am proud of this work. And I am excited to keep building on it.

Thank you very much for your attention. I am happy to take any questions.

*[Step back slightly. Open your hands toward the room.]*

---

*[END OF SCRIPT]*

---

## Presenter Notes

**Timing:** Approximately 28–34 minutes at a natural speaking pace, allowing for pauses and audience reaction.

**Tips:**
- Keep a glass of water nearby. Slides 4, 13, and 14 are dense — take a sip-and-pause before continuing through them.
- Slides 8 and 25 (the GOAT debate and nationality table) tend to generate audience energy — lean into it.
- If running short on time, Slides 20 and 23 can each be reduced to a single key statistic without losing the narrative flow.
- Practice the transition lines especially — they are what make the presentation feel like one continuous story rather than twenty-nine disconnected slides.
- For Q&A: if asked about a specific KPI, refer back to the relevant slide number. If asked about future work, mention the Ergast API and FastF1 as the immediate next steps. If asked about the code, offer to share the project folder after the session.
