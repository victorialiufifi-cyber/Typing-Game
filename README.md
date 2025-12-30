# ⌨️ Typing Master - Beginner Edition

A progressive typing game designed for beginners to learn touch typing with real words and a fair scoring system.

## 🎮 Features

### Progressive Learning System
- **5 Levels** covering the entire keyboard
- Each level unlocks after achieving 90% score
- Progress is automatically saved

### Real Word Practice - Progressive Difficulty
Practice with real words that get longer and more challenging:

**Level 1 - Home Row (Beginner)**
- Keys: A, S, D, F, G, H, J, K, L, ;
- Examples: sad, dad, had, all, fall, hall, salad, glass, flag, flash
- Length: 3-6 characters
- Common everyday words using only home row keys

**Level 2 - Top Row (Intermediate)**
- Adds: Q, W, E, R, T, Y, U, I, O, P
- Examples: type, write, water, power, paper, super, people, pretty, player
- Length: 4-6 characters
- Common words including top row keys

**Level 3 - Bottom Row (Advanced)**
- Adds: Z, X, C, V, B, N, M, comma, period
- Examples: man, can, come, home, name, make, face, place, voice, music
- Length: 3-8 characters
- Common everyday vocabulary words

**Level 4 - Numbers (Expert)**
- Adds: 0-9
- Examples: page1, room12, day30, year2024, top10, code456, level99
- Length: 5-8 characters
- Common words/phrases with numbers

**Level 5 - Special Keys (Master)**
- All characters including symbols
- Examples: hi!, yes?, name@mail.com, cost$5, save-now, user_id, 50%off
- Length: 3-13 characters
- Real-world formats: emails, prices, simple expressions

### Fair Scoring System

**How Scoring Works:**
```
Score = (Correct Keys - Wrong Keys) / Total Keys Typed × 100%
```

**Examples:**
- Type 50 correct, 10 wrong = (50-10)/60 = 66.7%
- Type 90 correct, 5 wrong = (90-5)/95 = 89.5%
- Type 95 correct, 5 wrong = (95-5)/100 = 90% ✓ PASS!

**Time Pressure:**
- You have **1 second** to type each character
- If you take longer, you get **-1 penalty** to your score
- **No penalties during word transitions** - take your time to read the next word!
- **No penalty before first key** - the timer starts after your first keystroke
- This encourages quick, accurate typing!

**Game Over Condition:**
- If your score drops to **0% or below**, the game ends immediately
- You'll see your final stats and can retry the level
- Avoid too many mistakes or timeouts!

**To Pass a Level:**
- You must achieve **90% or higher**
- Complete **10 words** in the level
- Keep your score above 0% throughout
- If you don't reach 90%, you can retry

### Visual Learning Aids
- **Color-coded display**:
  - 🟢 Green: Already typed correctly
  - 🟡 Yellow: Current character to type
  - ⚪ Gray: Remaining characters
- **Visual keyboard** with highlighted keys
- **Finger hints** showing which finger to use
- **Home row indicators** (blue keys with bumps)
- **Real-time feedback** for correct/wrong keys

### Audio Feedback
- **Background music**: Quiet, looping music during gameplay
- **Correct sound**: Pleasant ascending tone when typing correctly
- **Wrong sound**: Warning descending tone for mistakes
- **Game over music**: Hilarious music when score drops to 0%
- All sounds are subtle and non-intrusive

### Statistics Tracking
- **Score**: Live percentage score
- **Score Meter**: Visual bar showing your score with color coding
  - Shows your current score percentage on the bar itself
  - Red (0-35%): Needs improvement
  - Orange (35-60%): Getting better
  - Yellow (60-80%): Good progress
  - Green (80-90%): Almost there
  - Blue (90-100%): Excellent! ✓
  - **Bold black line with arrows at 90%** marks the passing threshold clearly
- **Words Progress**: Shows X/10 words completed
- **Pass Requirement**: Always shows 90% target
- **Final Stats**:
  - Final score percentage
  - Accuracy percentage
  - Correct key count
  - Wrong key count

## 🎯 How to Play

1. **Start**: Open `index.html` in your browser
2. **Choose Level**: Click on an unlocked level
3. **Type Words**:
   - Look at the word displayed
   - Type each character in order
   - Watch the character highlight move forward
4. **Complete**: Finish 10 words with 90%+ score to pass

## 📊 Understanding Your Score

### Score vs Accuracy
- **Score** = Normalized metric considering penalties for wrong keys
- **Accuracy** = Simple percentage of correct keys (ignores penalties)

Example:
- Type 100 characters: 90 correct, 10 wrong
- **Accuracy**: 90% (90/100 correct)
- **Score**: 80% ((90-10)/100 normalized score)

### Score Meter Colors
The visual score bar uses a "temperature" color scheme:
- **Higher scores = Colder colors** (blue/green = cool & calm)
- **Lower scores = Warmer colors** (red/orange = hot & urgent)
- The black line at 90% marks your goal

### Why 90% Threshold?
A 90% score means:
- You can make 1 mistake per 10 characters
- High accuracy with room for learning
- Professional typing standard for beginners

## 💡 Tips for Success

1. **Position**: Rest fingers on home row (ASDF JKL;)
2. **Look**: Watch the screen, not your hands
3. **Balance Speed & Accuracy**: You have 1 second per character - be quick and accurate!
4. **Finger Assignment**:
   - Each finger has specific keys
   - Use the hints to learn proper fingering
   - Numbers use same fingers as top row
5. **90% Goal**: You need high accuracy, so focus on correctness
6. **Practice**: Long words require more focus - retry levels as needed
7. **Break Down**: Think of long words in chunks (civ-il-i-za-tion)
8. **Special Characters**: Learn the shift combinations for symbols
9. **Time Management**: Keep a quick pace - the 1 second timer keeps you moving!
10. **Word Transitions**: Take a breath between words - no penalties are applied during the "Word Complete!" message

## 🎨 Visual Feedback

### Key Colors
- **Blue keys**: Home row (where fingers rest)
- **Yellow glow**: Current key to press
- **Green flash**: Correct key pressed
- **Red flash**: Wrong key pressed

### Score Colors
- **Green (90-100%)**: Excellent! ✓
- **Yellow (70-89%)**: Good progress
- **Red (0-69%)**: Keep practicing

## 🔧 Technical Details

### Scoring Formula
```javascript
totalKeys = correctCount + wrongCount
rawScore = correctCount - wrongCount
finalScore = (rawScore / totalKeys) * 100
// Clamped between 0-100%
```

### Level Requirements
- 10 words per level
- 90% minimum score to pass
- Next level unlocks on pass
- Progress saved in localStorage

## 📁 Files

- `index.html` - Game structure and UI
- `style.css` - Visual design and animations
- `game.js` - Game logic and scoring system
- `README.md` - This file

## 🚀 Getting Started

Simply open `index.html` in any modern web browser. No installation or server required!

### Adding Background Music (Optional)

The game includes sound effects by default, but you can add your own background music:

1. Download royalty-free music from:
   - [Incompetech](https://incompetech.com) (Creative Commons)
   - [Bensound](https://bensound.com) (Free with attribution)
   - [Freesound](https://freesound.org) (Various licenses)

2. Create a `music` folder in the typing_game directory

3. Add your music file (e.g., `background.mp3`)

4. Edit `index.html` and add the source inside the audio tag:
   ```html
   <audio id="background-music" preload="auto">
       <source src="music/background.mp3" type="audio/mpeg">
   </audio>
   ```

**Recommended music style**: Calm, ambient, instrumental music without vocals works best for concentration.

### Adding Game Over Music (Optional)

Make the game over screen hilarious with funny sound effects:

1. Download funny sound effects from:
   - [Freesound](https://freesound.org) - Search for: "sad trombone", "fail", "game over"
   - [Zapsplat](https://www.zapsplat.com) - Free sound effects
   - [Mixkit](https://mixkit.co/free-sound-effects/) - Free sound effects

2. Save your file (e.g., `gameover.mp3`) in the `music` folder

3. Edit `index.html` and add the source inside the game over audio tag:
   ```html
   <audio id="gameover-music" preload="auto">
       <source src="music/gameover.mp3" type="audio/mpeg">
   </audio>
   ```

**Suggested sounds**:
- Sad trombone (wah-wah-waaah)
- Circus music
- Price is Right fail horn
- Comical "boing" sounds
- Mario death sound
- Dramatic "dun dun dunnn"

## 📝 License

Free to use for educational purposes. Happy typing! 🎉
