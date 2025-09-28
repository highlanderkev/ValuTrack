# **App Name**: ValuTrack

## Core Features:

- Add New Game: Allows users to add new game titles to track their in-game currencies.
- Define In-Game Currencies: Lets users define the names and details for specific in-game currencies within each added game.
- Set Purchase Pack Prices: Enables users to set the real-world prices for various purchase packs of each in-game currency.
- Real-World Cost Calculator: Automatically calculates the real-world cost per unit of in-game currency based on the input purchase pack prices.
- Dashboard View: Displays all tracked games and their currency values in a comprehensive dashboard view. Offers recommendations and warnings when specific tracked currencies go above or below set thresholds, acting as a smart tool to alert the user. This tool employs an AI model to parse numerical data about multiple tracked currencies, along with purchase prices, unit costs and the dates and frequency these datapoints were added to the tracker. The LLM compares the parsed input against pre-defined thresholds (currency minimums, currency maximums and time intervals). It performs numerical analysis and then responds as a tool either (a) 'not required' when there are no user thresholds or their thresholds have not been breached or (b) generates output with insights, only in those cases where either type of user thresholds have been met.

## Style Guidelines:

- Background color: Dark grey (#121212) to establish a dark mode theme.
- Primary color: Neon Green (#39FF14) for main interactive elements to align with the gamer aesthetic and provide high contrast.
- Accent color: Purple (#BD00FF) used sparingly for highlights and secondary interactive elements. It is analogous to green on the color wheel.
- Body and headline font: 'Space Grotesk', a sans-serif font to bring a techy feel.
- Use flat style icons with neon green and purple accents.
- Modern and intuitive layout with clear separation of sections for each game.