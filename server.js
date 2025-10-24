const express = require('express');
const path = require('path');
const app = express();

const characterData = require('./character_data.json');
const allCharacterData = require('./player_list.json');

function buildPlayerListHtml(playerList) {
    let listHtml = `
        <div class="max-w-4xl w-full mx-auto mb-8 bg-white rounded-xl shadow-lg overflow-hidden">
            <div class="p-8">
                <h3 class="text-xl font-semibold text-center text-gray-800 mb-6">Character List</h3>
                <!-- Table Header -->
                <div class="grid grid-cols-3 gap-4 pb-2 border-b border-gray-300 font-semibold text-gray-700">
                    <div class="text-left">Player Name</div>
                    <div class="text-left">Real Name</div>
                    <div class="text-left">Role</div>
                </div>
                <!-- Table Body -->
                <div class="mt-4 space-y-3">
    `;

    // Loop over the JSON data to create a "row" for each player
    for (const player of playerList) {
        listHtml += `
            <div class="grid grid-cols-3 gap-4 text-sm text-gray-800">
                <div class="font-medium">${player.playerName}</div>
                <div>${player.realName}</div>
                <div>${player.role}</div>
            </div>
        `;
    }

    listHtml += `</div></div></div>`;
    return listHtml;
}

function buildCardHtml(character) {
    
    const buildList = (items) => {
        if (!items || items.length === 0) return '';
        return items.map(item => 
            `<li class="text-gray-900"><span class="text-gray-900">${item}</span></li>`
        ).join('');
    };

    const buildRelationships = (items) => {
        if (!items || items.length === 0) return '';
        return items.map(item => 
            `<li class="text-gray-900"><span class="font-semibold text-gray-900">${item.type}:</span> <span class="text-gray-900">${item.text}</span></li>`
        ).join('');
    };

    return `
        <div class="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden character-card mb-8">
            <div class="bg-indigo-700 p-6">
                <h1 class="text-3xl font-semibold text-white text-center">${character.name}</h1>
                <h2 class="text-sm font-light text-indigo-200 text-center uppercase tracking-wider mt-1">
                    ${character.title} — Alignment: ${character.alignment}
                </h2>
            </div>
            
            <div class="p-8 space-y-8">
                <!-- Public Cover Section -->
                <section>
                    <h3 class="text-xl font-semibold text-indigo-800 border-b border-gray-200 pb-2">Public Cover</h3>
                    <div class="space-y-4 mt-4 bg-gray-50 p-6 rounded-lg">
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Bio:</h4>
                            <p class="text-gray-900 mt-1">${character.bio}</p>
                        </div>
                        
                        ${character.moreInfo ? `
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">More Information:</h4>
                            <p class="text-gray-900 mt-1">${character.moreInfo}</p>
                        </div>
                        ` : ''}
                        
                        ${character.journalistStatement ? `
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Journalist Statement:</h4>
                            <p class="text-gray-900 mt-1 italic">${character.journalistStatement}</p>
                        </div>
                        ` : ''}

                        ${character.publicLines ? `
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Public Lines:</h4>
                            <p class="text-gray-900 mt-1">${character.publicLines}</p>
                        </div>
                        ` : ''}
                        
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Tick:</h4>
                            <p class="text-gray-900 mt-1">${character.tick}</p>
                        </div>
                    </div>
                </section>

                <!-- Objectives Section -->
                <section>
                    <h3 class="text-xl font-semibold text-indigo-800 border-b border-gray-200 pb-2">Objectives</h3>
                    <div class="space-y-4 mt-4 bg-gray-50 p-6 rounded-lg">
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Primary:</h4>
                            <p class="text-gray-900 mt-1">${character.primaryObjective}</p>
                        </div>
                        
                        ${character.secondaryObjective ? `
                        <div>
                            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Secondary:</h4>
                            <p class="text-gray-900 mt-1">${character.secondaryObjective}</p>
                        </div>
                        ` : ''}
                    </div>
                </section>

                <!-- Starting Knowledge Section (Conditional) -->
                ${character.startingKnowledge ? `
                <section>
                    <h3 class="text-xl font-semibold text-indigo-800 border-b border-gray-200 pb-2">Starting Knowledge (private)</h3>
                    <div class="mt-4 bg-gray-50 p-6 rounded-lg">
                        ${character.startingKnowledge.title ? `<p class="text-sm font-semibold text-gray-700 mb-2">${character.startingKnowledge.title}</p>` : ''}
                        <ul class="list-disc list-outside text-gray-900 mt-2 space-y-2 text-indigo-600">
                            ${buildList(character.startingKnowledge.bullets)}
                        </ul>
                    </div>
                </section>
                ` : ''}

                <!-- Secrets at Risk Section (Conditional) -->
                ${character.secretsAtRisk ? `
                <section>
                    <h3 class="text-xl font-semibold text-indigo-800 border-b border-gray-200 pb-2">Secrets at Risk</h3>
                    <div class="mt-4 bg-gray-50 p-6 rounded-lg">
                        <ul class="list-disc list-outside text-gray-900 mt-2 space-y-2 text-indigo-600">
                            ${buildList(character.secretsAtRisk)}
                        </ul>
                    </div>
                </section>
                ` : ''}

                <!-- Relationships Section (Conditional) -->
                ${character.relationships ? `
                <section>
                    <h3 class="text-xl font-semibold text-indigo-800 border-b border-gray-200 pb-2">Relationships</h3>
                    <div class="mt-4 bg-gray-50 p-6 rounded-lg">
                        <ul class="list-disc list-outside text-gray-900 mt-2 space-y-2 text-indigo-600">
                            ${buildRelationships(character.relationships)}
                        </ul>
                    </div>
                </section>
                ` : ''}
            </div>
        </div>
    `;
}


const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/get-card', (req, res) => {
    const rawPhrase = req.body.phrase || "";
    const normalizedPhrase = rawPhrase.toLowerCase().replace(/\s+/g, '');
    const character = characterData[normalizedPhrase];

    if (character) {
        const cardHtml = buildCardHtml(character);
        const playerHtml = buildPlayerListHtml(allCharacterData);
	
        res.send(cardHtml + playerHtml);
    } else {
        res.status(404).send('Invalid phrase');
    }
});


app.listen(PORT, () => {
    console.log(`Character server running on http://localhost:${PORT}`);
});

