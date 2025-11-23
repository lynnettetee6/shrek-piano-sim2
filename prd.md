## 🎹 Final Product Requirements Document (PRD): Shrek's Voxel Piano Masterclass

### 1. 🌟 Vision & Goal

* **Vision:** A first-person, voxel-art-style piano simulator that blends interactive music learning with a comedic, high-stakes environment where Shrek is the demanding (but ultimately rewarding) instructor.
* **Goal:** Create a unique, engaging, and memorable music simulation game that offers a novel way to practice piano basics and timing, leveraging highly recognizable meme/viral songs and a strong visual identity.

---

### 2. 🎯 Target Audience

* Casual gamers who enjoy unique, comedic, and slightly challenging simulations.
* Players looking for a fun, non-traditional music game experience.
* Fans of the voxel art style and/or the humor of the *Shrek* universe.

---

### 3. ✨ Core Gameplay Features (User Stories)

| ID | Feature Description | Priority |
| :--- | :--- | :--- |
| **G1** | **First-Person POV:** The entire game must be rendered in a low-poly/voxel style, viewed from the player's seated perspective at the piano. | High |
| **G2** | **Shrek's Introduction:** The player knocks on a door, Shrek opens it, and walks the player to the piano stool. | High |
| **G3** | **Interactive Song Selection:** Shrek presents rough, damp music sheets. The player can use **Left/Right Arrow Keys** to cycle through the available songs. | High |
| **G4** | **Music Sheet UI:** The selection UI must clearly display **Title, Duration,** and **Difficulty Level** (1-5 Ogre Levels). | High |
| **G5** | **Dynamic Music Stand:** Upon selection, the chosen sheet visually moves onto the piano's music stand. | High |
| **G6** | **Piano Simulation & Note Highlighting:** As the player hits notes, the corresponding note on the sheet glows **yellow** (upcoming) then turns **green** (correctly hit). | High |
| **G7** | **The Ogre's Punishment (Wrong Note Mechanic):** If the player plays an incorrect key or misses the timing ($\pm 100ms$ tolerance), Shrek immediately hits the player's voxel fingers. This triggers a screen shake, a **"WRONG KEY!"** pop-up, an angry grunt sound, and a mandatory 1-second delay before resumption. | High |
| **G8** | **Success and Reward:** Upon correctly finishing the entire song, Shrek gives a loud, wet **SMOOCH** (kiss) on the player's forehead. | High |

---

### 4. 🎶 Starter Song List & Input Mapping

#### **4.1. Viral & Meme Song List**

| \# | Title | Duration (Approx.) | Difficulty (Ogre Levels 1-5) | Key Melody Type |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **All Star (Shrek Intro)** | 0:15 | ⭐ (Ogre Level 1) | Simple, slow melody. |
| **2** | **The GigaChad Theme (Can You Feel My Heart)** | 0:25 | ⭐⭐ (Ogre Level 2) | Slow chords and bassline. |
| **3** | **Spooky Scary Skeletons** | 0:35 | ⭐⭐⭐ (Ogre Level 3) | Moderate speed, testing timing. |
| **4** | **Rat Dance (Meme)** | 0:30 | ⭐⭐⭐⭐ (Ogre Level 4) | Fast, repetitive notes, testing dexterity. |
| **5** | **Never Gonna Give You Up** | 0:45 | ⭐⭐⭐⭐⭐ (Ogre Level 5) | Complex riff, requiring white and black key precision. |

#### **4.2. Keyboard Mapping Configuration**

The input uses a standard keyboard, mapping to roughly two and a half octaves (C3 to C5).

| Piano Note | White Keys (QWERTY Row) | Piano Note | Black Keys (Number Row) |
| :--- | :--- | :--- | :--- |
| **C3** | **A** | **C#3** | **W** |
| **D3** | **S** | **D#3** | **E** |
| **E3** | **D** | **F#3** | **T** |
| **F3** | **F** | **G#3** | **Y** |
| **G3** | **G** | **A#3** | **U** |
| **A3** | **H** | **C#4** | **O** |
| **B3** | **J** | **D#4** | **P** |
| **C4 (Middle C)** | **K** | **F#4** | **7** (Example shift) |
| **D4** | **L** | **G#4** | **8** (Example shift) |
| **E4** | **;** | **A#4** | **9** (Example shift) |
| **F4** | **'** | | |

---

### 5. 🎨 Art & Sound Requirements

| Category | Requirement | Detail |
| :--- | :--- | :--- |
| **Visual Style** | **Voxel/Low-Poly 3D:** Must use a distinct, stylized voxel aesthetic for all assets, adhering strictly to the look of the initial visual concept. |
| **Assets - Piano** | **Weathered Grand Piano:** Must look old, heavily worn, muddy, and feature moss/algae growth on its surface. Keys should appear discolored and chipped. |
| **Assets - Shrek** | Highly expressive voxel model of Shrek. Animations must include the rapid finger-slap motion and the final, tender head-kiss. |
| **Sound - Music** | Key press audio should have a subtle "clunk" or "damp" quality to reflect the old, muddy instrument. |
| **Sound - Punishment** | Distinct, impactful **"thwack"** or **"slap"** sound combined with an angry ogre roar/grunt. |
| **Sound - Ambient** | Persistent, subtle swamp sounds (croaking frogs, buzzing insects, wind) to establish immersion. |

---

### 6. 🌳 Environment & Atmosphere

| ID | Element | Description |
| :--- | :--- | :--- |
| **E1** | **Overall Atmosphere** | A thick, humid, and slightly eerie swamp atmosphere. Muted, desaturated colors with a pervasive greenish-brown tint. |
| **E2** | **Setting** | The piano is situated on a simple, weathered wooden dock/path outside Shrek's iconic, rundown wooden hut. |
| **E3** | **Water & Flora** | Murky, dark green-brown swamp water. Large, ancient cypress trees with exposed roots (knees) and moss/Spanish moss hanging from the branches dominate the scene. |
| **E4** | **Lighting** | Dim, diffused lighting, suggesting fog or mist hanging low over the water, consistent with the visual concept. |
| **E5** | **Small Details** | A rustic, hand-painted **"Beware Ogre"** sign is prominently displayed. Scattered, discarded items (empty cans) reinforce the lived-in swamp feel. |

---

### 7. 📈 Success Metrics

* **Player Feedback:** High ratings for the game's humor, concept, and unique teaching mechanic.
* **Engagement:** A high rate of players attempting and successfully completing the more difficult (Ogre Level 4+) songs.

---

This complete PRD now covers the vision, features, content (songs/mapping), and detailed visual/audio requirements needed to start development.

Would you like to detail the **specific animation or dialogue lines** Shrek will use (besides the ones already defined) to enhance his comedic persona?