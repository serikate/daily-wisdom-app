// 格言データベース - 気分別に分類された励ましと癒しの言葉
const quotesDatabase = {
    tired: {
        jp: [
            {
                text: "休息は怠惰ではない。それは健康にとって絶対に必要である。",
                author: "シャルル・カルネ"
            },
            {
                text: "疲れた時こそ、自分を大切にする時間を作ろう。",
                author: "作者不明"
            },
            {
                text: "木も太陽に向かって成長するために、根を深く張り休息をとる。",
                author: "作者不明"
            },
            {
                text: "今日の疲れは、明日の力を生み出すための充電時間。",
                author: "作者不明"
            },
            {
                text: "無理をしないことも、一つの勇気である。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit.",
                author: "Ralph Marston"
            },
            {
                text: "Take rest; a field that has rested gives a bountiful crop.",
                author: "Ovid"
            },
            {
                text: "Sometimes the most productive thing you can do is relax.",
                author: "Mark Black"
            },
            {
                text: "Rest is not idleness, and to lie sometimes on the grass under trees on a summer's day is not a waste of time.",
                author: "John Lubbock"
            },
            {
                text: "Your body and mind deserve the same care you give to others.",
                author: "Unknown"
            }
        ]
    },
    
    sad: {
        jp: [
            {
                text: "涙の後に光がやってくる。夜が深いほど、朝は輝く。",
                author: "作者不明"
            },
            {
                text: "悲しみは感じてもいい。それは愛の証拠だから。",
                author: "作者不明"
            },
            {
                text: "雨が止まない日はない。必ず太陽は昇る。",
                author: "作者不明"
            },
            {
                text: "今の痛みは、将来の強さを育てている。",
                author: "作者不明"
            },
            {
                text: "暗闇があるからこそ、光の尊さがわかる。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "The way sadness works is one of the strange riddles of the world. If you are stricken with a great sadness, you may feel as if you have been set aflame, not only because of the enormous pain but also because your sadness may spread over your life, like smoke from an enormous fire.",
                author: "Lemony Snicket"
            },
            {
                text: "Tears are words that need to be written.",
                author: "Paulo Coelho"
            },
            {
                text: "The sun will rise and we will try again.",
                author: "Twenty One Pilots"
            },
            {
                text: "You are allowed to feel your feelings. You are allowed to take up space.",
                author: "Unknown"
            },
            {
                text: "This too shall pass. It might pass like a kidney stone, but it will pass.",
                author: "Unknown"
            }
        ]
    },
    
    anxious: {
        jp: [
            {
                text: "今この瞬間に集中しよう。未来は今の積み重ねで作られる。",
                author: "作者不明"
            },
            {
                text: "不安は雲のようなもの。時間が経てば流れていく。",
                author: "作者不明"
            },
            {
                text: "深呼吸をして、今ここにいることを感じよう。",
                author: "作者不明"
            },
            {
                text: "心配事の90％は起こらない。残り10％も対処できる。",
                author: "作者不明"
            },
            {
                text: "あなたはこれまでも乗り越えてきた。今回も大丈夫。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "Anxiety is the dizziness of freedom.",
                author: "Søren Kierkegaard"
            },
            {
                text: "You have been assigned this mountain to show others it can be moved.",
                author: "Mel Robbins"
            },
            {
                text: "Breathe in peace, breathe out worry.",
                author: "Unknown"
            },
            {
                text: "You are braver than you believe, stronger than you seem, and smarter than you think.",
                author: "A.A. Milne"
            },
            {
                text: "Present moment awareness is the key to healing anxiety.",
                author: "Unknown"
            }
        ]
    },
    
    unmotivated: {
        jp: [
            {
                text: "小さな一歩から始めよう。大きな旅路も最初の一歩から。",
                author: "作者不明"
            },
            {
                text: "やる気は行動の後についてくる。まず動いてみよう。",
                author: "作者不明"
            },
            {
                text: "完璧を目指さず、進歩を目指そう。",
                author: "作者不明"
            },
            {
                text: "今日の小さな努力が、明日の大きな成果になる。",
                author: "作者不明"
            },
            {
                text: "立ち止まっていても時間は流れる。ゆっくりでも前に進もう。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "The way to get started is to quit talking and begin doing.",
                author: "Walt Disney"
            },
            {
                text: "You don't have to be great to get started, but you have to get started to be great.",
                author: "Les Brown"
            },
            {
                text: "The secret of getting ahead is getting started.",
                author: "Mark Twain"
            },
            {
                text: "Motivation is what gets you started. Habit is what keeps you going.",
                author: "Jim Ryun"
            },
            {
                text: "Progress, not perfection, is the goal.",
                author: "Unknown"
            }
        ]
    },
    
    lonely: {
        jp: [
            {
                text: "あなたは一人じゃない。この世界のどこかに、あなたを思う人がいる。",
                author: "作者不明"
            },
            {
                text: "孤独は時として、自分自身と向き合う貴重な時間。",
                author: "作者不明"
            },
            {
                text: "自分を愛せるようになると、孤独も友達になる。",
                author: "作者不明"
            },
            {
                text: "誰かに愛されるより大切なのは、誰かを愛すること。",
                author: "作者不明"
            },
            {
                text: "つながりは見えないところにもある。星のように。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "You are never alone. You are eternally connected with everyone.",
                author: "Amit Ray"
            },
            {
                text: "The greatest thing in the world is to know how to belong to oneself.",
                author: "Michel de Montaigne"
            },
            {
                text: "Loneliness is not lack of company, loneliness is lack of purpose.",
                author: "Guillermo Maldonado"
            },
            {
                text: "You cannot be lonely if you like the person you're alone with.",
                author: "Wayne Dyer"
            },
            {
                text: "Connection is why we're here. We are hardwired to connect with others.",
                author: "Brené Brown"
            }
        ]
    },
    
    stressed: {
        jp: [
            {
                text: "ストレスは悪いものではない。それは成長のサイン。",
                author: "作者不明"
            },
            {
                text: "今できることだけに集中しよう。コントロールできないことは手放そう。",
                author: "作者不明"
            },
            {
                text: "嵐が過ぎ去るのを待つのではなく、雨の中で踊ることを学ぼう。",
                author: "作者不明"
            },
            {
                text: "一度に一つずつ。山も一歩ずつ登るもの。",
                author: "作者不明"
            },
            {
                text: "今日という日は、昨日悩んでいた明日。きっと乗り越えられる。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "You have power over your mind - not outside events. Realize this, and you will find strength.",
                author: "Marcus Aurelius"
            },
            {
                text: "Don't let yesterday take up too much of today.",
                author: "Will Rogers"
            },
            {
                text: "Life isn't about waiting for the storm to pass. It's about learning to dance in the rain.",
                author: "Vivian Greene"
            },
            {
                text: "You can't control everything. Sometimes you just need to relax and have faith.",
                author: "Kody Keplinger"
            },
            {
                text: "Stress is not what happens to us. It's our response to what happens.",
                author: "Maureen Killoran"
            }
        ]
    },
    
    hopeful: {
        jp: [
            {
                text: "希望は心の中に宿る小さな炎。絶対に消えることはない。",
                author: "作者不明"
            },
            {
                text: "明日は新しい始まり。今日の失敗は明日の成功の種。",
                author: "作者不明"
            },
            {
                text: "困難な時期こそ、希望が一番光る時。",
                author: "作者不明"
            },
            {
                text: "夢は逃げない。逃げるのはいつも自分。",
                author: "作者不明"
            },
            {
                text: "最も暗い夜の後に最も美しい朝が来る。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "Hope is the thing with feathers that perches in the soul.",
                author: "Emily Dickinson"
            },
            {
                text: "Even the darkest night will end and the sun will rise.",
                author: "Victor Hugo"
            },
            {
                text: "Hope is a waking dream.",
                author: "Aristotle"
            },
            {
                text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
                author: "Walt Whitman"
            },
            {
                text: "The future belongs to those who believe in the beauty of their dreams.",
                author: "Eleanor Roosevelt"
            }
        ]
    },
    
    grateful: {
        jp: [
            {
                text: "感謝の心は、幸せを引き寄せる磁石。",
                author: "作者不明"
            },
            {
                text: "今日あることを当たり前だと思わずに、奇跡だと感じよう。",
                author: "作者不明"
            },
            {
                text: "小さなことにも感謝できる人は、大きな幸せを見つけられる。",
                author: "作者不明"
            },
            {
                text: "感謝は過去を意味あるものにし、今日に平和をもたらし、明日への希望を創る。",
                author: "作者不明"
            },
            {
                text: "ありがとうという言葉は、心のビタミン。",
                author: "作者不明"
            }
        ],
        en: [
            {
                text: "Gratitude turns what we have into enough.",
                author: "Unknown"
            },
            {
                text: "Be thankful for what you have; you'll end up having more.",
                author: "Oprah Winfrey"
            },
            {
                text: "Gratitude is not only the greatest of virtues but the parent of all others.",
                author: "Cicero"
            },
            {
                text: "The hardest thing in life is to know which bridge to cross and which to burn.",
                author: "David Russell"
            },
            {
                text: "Reflect upon your present blessings, of which every man has many.",
                author: "Charles Dickens"
            }
        ]
    }
};

// 格言をランダムに選択する関数
function getRandomQuote(mood, language) {
    const moodQuotes = quotesDatabase[mood];
    if (!moodQuotes || !moodQuotes[language]) {
        return {
            text: language === 'jp' ? 
                "今日も一歩ずつ、前に進んでいこう。" : 
                "One step at a time, let's move forward today.",
            author: language === 'jp' ? "作者不明" : "Unknown"
        };
    }
    
    const quotes = moodQuotes[language];
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

// 気分の表示名を取得する関数
function getMoodDisplayName(mood, language) {
    const moodNames = {
        tired: { jp: "疲れている", en: "Tired" },
        sad: { jp: "悲しい", en: "Sad" },
        anxious: { jp: "不安", en: "Anxious" },
        unmotivated: { jp: "やる気がない", en: "Unmotivated" },
        lonely: { jp: "寂しい", en: "Lonely" },
        stressed: { jp: "ストレス", en: "Stressed" },
        hopeful: { jp: "希望を持ちたい", en: "Need Hope" },
        grateful: { jp: "感謝したい", en: "Grateful" }
    };
    
    return moodNames[mood] ? moodNames[mood][language] : mood;
}
