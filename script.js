/*
 * 設定欄：実験用の音源やプロンプトを変更するときは、基本的にここだけ編集します。
 * 音声ファイルはこのHTMLと同じフォルダ内の audio/ に配置してください。
 */
const CONFIG = {
  // Apps Scriptをウェブアプリとしてデプロイした後、そのURLを設定します。
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbz9ULWN_t5vI6ZxwU4k27504npjMijiZ2Z1CLjx3qGAI4fmimfo3erPhoquqDHCvjff9w/exec",

  // Part 1：プロンプトごとに3候補を評価します。
  // プロンプトや音源ファイルを変更するときは、基本的にここを編集してください。
  generation: {
    prompts: [
      {
        id: "PROMPT_01",
        label: "プロンプト①",
        prompt: "Piano（ピアノ）",
        sounds: [
          { id: "P1_A", label: "生成音 A", src: "audio/generation/Prompt1A.wav" },
          { id: "P1_B", label: "生成音 B", src: "audio/generation/Prompt1B.wav" },
          { id: "P1_C", label: "生成音 C", src: "audio/generation/Prompt1C.wav" }
        ]
      },
      {
        id: "PROMPT_02",
        label: "プロンプト②",
        prompt: "Pipe Organ（パイプオルガン）",
        sounds: [
          { id: "P2_A", label: "生成音 A", src: "audio/generation/Prompt2A.wav" },
          { id: "P2_B", label: "生成音 B", src: "audio/generation/Prompt2B.wav" },
          { id: "P2_C", label: "生成音 C", src: "audio/generation/Prompt2C.wav" }
        ]
      },
      {
        id: "PROMPT_03",
        label: "プロンプト③",
        prompt: "Violin（バイオリン）",
        sounds: [
          { id: "P3_A", label: "生成音 A", src: "audio/generation/Prompt3A.wav" },
          { id: "P3_B", label: "生成音 B", src: "audio/generation/Prompt3B.wav" },
          { id: "P3_C", label: "生成音 C", src: "audio/generation/Prompt3C.wav" }
        ]
      },
      {
        id: "PROMPT_04",
        label: "プロンプト④",
        prompt: "Trumpet（トランペット）",
        sounds: [
          { id: "P4_A", label: "生成音 A", src: "audio/generation/Prompt4A.wav" },
          { id: "P4_B", label: "生成音 B", src: "audio/generation/Prompt4B.wav" },
          { id: "P4_C", label: "生成音 C", src: "audio/generation/Prompt4C.wav" }
        ]
      },
      {
        id: "PROMPT_05",
        label: "プロンプト⑤",
        prompt: "Synthesizer, Warm, Soft（シンセサイザー、暖かい、柔らかい）",
        sounds: [
          { id: "P5_A", label: "生成音 A", src: "audio/generation/Prompt5A.wav" },
          { id: "P5_B", label: "生成音 B", src: "audio/generation/Prompt5B.wav" },
          { id: "P5_C", label: "生成音 C", src: "audio/generation/Prompt5C.wav" }
        ]
      },
      {
        id: "PROMPT_06",
        label: "プロンプト⑥",
        prompt: "Synthesizer, Hard, Sharp（シンセサイザー、硬い、鋭い）",
        sounds: [
          { id: "P6_A", label: "生成音 A", src: "audio/generation/Prompt6A.wav" },
          { id: "P6_B", label: "生成音 B", src: "audio/generation/Prompt6B.wav" },
          { id: "P6_C", label: "生成音 C", src: "audio/generation/Prompt6C.wav" }
        ]
      },
      {
        id: "PROMPT_07",
        label: "プロンプト⑦",
        prompt: "Synthesizer, Bright, Light（シンセサイザー、明るい、軽い）",
        sounds: [
          { id: "P7_A", label: "生成音 A", src: "audio/generation/Prompt7A.wav" },
          { id: "P7_B", label: "生成音 B", src: "audio/generation/Prompt7B.wav" },
          { id: "P7_C", label: "生成音 C", src: "audio/generation/Prompt7C.wav" }
        ]
      },
      {
        id: "PROMPT_08",
        label: "プロンプト⑧",
        prompt: "Synthesizer, Dark, Heavy（シンセサイザー、暗い、重い）",
        sounds: [
          { id: "P8_A", label: "生成音 A", src: "audio/generation/Prompt8A.wav" },
          { id: "P8_B", label: "生成音 B", src: "audio/generation/Prompt8B.wav" },
          { id: "P8_C", label: "生成音 C", src: "audio/generation/Prompt8C.wav" }
        ]
      },
      {
        id: "PROMPT_09",
        label: "プロンプト⑨",
        prompt: "Synthesizer, Aggressive, Distorted（シンセサイザー、攻撃的、歪んだ）",
        sounds: [
          { id: "P9_A", label: "生成音 A", src: "audio/generation/Prompt9A.wav" },
          { id: "P9_B", label: "生成音 B", src: "audio/generation/Prompt9B.wav" },
          { id: "P9_C", label: "生成音 C", src: "audio/generation/Prompt9C.wav" }
        ]
      },
      {
        id: "PROMPT_10",
        label: "プロンプト⑩",
        prompt: "Synthesizer, Tranceparency, Fantasy（シンセサイザー、透明感、幻想的）",
        sounds: [
          { id: "P10_A", label: "生成音 A", src: "audio/generation/Prompt10A.wav" },
          { id: "P10_B", label: "生成音 B", src: "audio/generation/Prompt10B.wav" },
          { id: "P10_C", label: "生成音 C", src: "audio/generation/Prompt10C.wav" }
        ]
      }
    ]
  },

  // Part 2のペア数は自由に変更できます。
  // ペアを増やす場合は、下のオブジェクトをコピーして追加してください。
  reconstruction: [
    {
      id: "REC_01",
      label: "音源ペア 1",
      originalSrc: "audio/reconstruction/Prompt1A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt1A_reconstruction.wav"
    },
    {
      id: "REC_02",
      label: "音源ペア 2",
      originalSrc: "audio/reconstruction/Prompt2A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt2A_reconstruction.wav"
    },
    {
      id: "REC_03",
      label: "音源ペア 3",
      originalSrc: "audio/reconstruction/Prompt3A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt3A_reconstruction.wav"
    },
    {
      id: "REC_04",
      label: "音源ペア 4",
      originalSrc: "audio/reconstruction/Prompt4A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt4A_reconstruction.wav"
    },
    {
      id: "REC_05",
      label: "音源ペア 5",
      originalSrc: "audio/reconstruction/Prompt5A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt5A_reconstruction.wav"
    },
    {
      id: "REC_06",
      label: "音源ペア 6",
      originalSrc: "audio/reconstruction/Prompt6A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt6A_reconstruction.wav"
    },
    {
      id: "REC_07",
      label: "音源ペア 7",
      originalSrc: "audio/reconstruction/Prompt7A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt7A_reconstruction.wav"
    },
    {
      id: "REC_08",
      label: "音源ペア 8",
      originalSrc: "audio/reconstruction/Prompt8A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt8A_reconstruction.wav"
    },
    {
      id: "REC_09",
      label: "音源ペア 9",
      originalSrc: "audio/reconstruction/Prompt9A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt9A_reconstruction.wav"
    },
    {
      id: "REC_10",
      label: "音源ペア 10",
      originalSrc: "audio/reconstruction/Prompt10A.wav",
      reconstructedSrc: "audio/reconstruction/Prompt10A_reconstruction.wav"
    }
  ]
};

const RECONSTRUCTION_METRICS = [
  { key: "timbre_similarity", label: "音色の類似度", question: "再現音は元音源と音色が似ている。" },
  { key: "temporal_similarity", label: "時間変化の類似度", question: "音の立ち上がりや減衰など、時間的な変化が似ている。" },
  { key: "brightness_similarity", label: "明るさの類似度", question: "再現音は元音源と明るさ（高音・低音の印象）が似ている。" },
  { key: "naturalness", label: "自然さ", question: "再現音に不自然な違和感が少ない。" },
  { key: "overall_similarity", label: "総合的な再現度", question: "再現音は元音源の特徴を全体的によく再現できている。" }
];

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function ratingMarkup(groupName, metric, label) {
  const radios = [1, 2, 3, 4, 5].map((n) => `
    <label class="rating-option">
      <input type="radio" name="${escapeHtml(groupName)}" value="${n}" required>
      <span>${n}</span>
    </label>`).join("");
  return `
    <fieldset class="rating-group">
      <legend>${escapeHtml(metric.label)}：${escapeHtml(metric.question)}</legend>
      <div class="rating-options">${radios}</div>
      <div class="scale-hint"><span>1：全くそう思わない</span><span>5：非常にそう思う</span></div>
    </fieldset>`;
}

function renderGeneration() {
  const host = $("generationList");
  host.innerHTML = CONFIG.generation.prompts.map((promptItem) => `
    <section class="prompt-section">
      <div class="prompt-heading">
        <h3>${escapeHtml(promptItem.label)}</h3>
        <div class="prompt-box"><strong>プロンプト：</strong>${escapeHtml(promptItem.prompt)}</div>
      </div>

      <div class="cards">
        ${promptItem.sounds.map((sound) => `
          <article class="sound-card">
            <h4>${escapeHtml(sound.label)}</h4>
            <div class="audio-block">
              <span class="audio-label">音源を再生</span>
              <audio controls preload="none" src="${escapeHtml(sound.src)}">
                お使いのブラウザは音声再生に対応していません。
              </audio>
            </div>
          </article>`).join("")}
      </div>

      <section class="panel prompt-evaluation">
        <h4>最もよかった候補</h4>
        <p class="help">3候補の中から、最もよかった音源を1つ選択してください。</p>
        <div class="choice-list">
          ${promptItem.sounds.map((sound) => `
            <label>
              <input type="radio" name="best_${escapeHtml(promptItem.id)}" value="${escapeHtml(sound.id)}" required>
              <span>${escapeHtml(sound.label)}</span>
            </label>`).join("")}
        </div>

        <div class="selected-candidate-ratings">
          ${ratingMarkup(`match_${promptItem.id}`, {
            label: "その候補での一致度",
            question: "選択した候補は、提示されたプロンプトのイメージにどの程度合っているか。"
          })}
          ${ratingMarkup(`quality_${promptItem.id}`, {
            label: "その候補での音質",
            question: "選択した候補の音質はどの程度よいか。"
          })}
        </div>

        <fieldset class="rating-group usable-count">
          <legend>使えると思う音の数（3候補中）</legend>
          <p class="help">実際に作品や制作などで使えると思う音源の数を選択してください。</p>
          <div class="count-options">
            ${[0, 1, 2, 3].map(n => `
              <label class="count-option">
                <input type="radio" name="usable_${escapeHtml(promptItem.id)}" value="${n}" required>
                <span>${n}個</span>
              </label>`).join("")}
          </div>
        </fieldset>
      </section>
    </section>`).join("");
}

function renderReconstruction() {
  const host = $("reconstructionList");
  if (!CONFIG.reconstruction.length) {
    host.innerHTML = '<div class="panel">評価対象の音源ペアはまだ設定されていません。</div>';
    return;
  }

  host.innerHTML = CONFIG.reconstruction.map((pair) => `
    <article class="sound-card">
      <h3>${escapeHtml(pair.label)}</h3>
      <div class="audio-block">
        <span class="audio-label">元音源</span>
        <audio controls preload="none" src="${escapeHtml(pair.originalSrc)}">
          お使いのブラウザは音声再生に対応していません。
        </audio>
      </div>
      <div class="audio-block">
        <span class="audio-label">再現音</span>
        <audio controls preload="none" src="${escapeHtml(pair.reconstructedSrc)}">
          お使いのブラウザは音声再生に対応していません。
        </audio>
      </div>
      ${RECONSTRUCTION_METRICS.map((metric) =>
        ratingMarkup(`rec_${pair.id}_${metric.key}`, metric, pair.label)
      ).join("")}
    </article>`).join("");
}

function collectRatings() {
  const records = [];
  const participantId = $("participantId").value.trim();

  for (const promptItem of CONFIG.generation.prompts) {
    const best = document.querySelector(`input[name="best_${promptItem.id}"]:checked`);
    const match = document.querySelector(`input[name="match_${promptItem.id}"]:checked`);
    const quality = document.querySelector(`input[name="quality_${promptItem.id}"]:checked`);
    const usable = document.querySelector(`input[name="usable_${promptItem.id}"]:checked`);
    const bestSound = promptItem.sounds.find(sound => sound.id === best.value);

    const common = {
      part: "Part1",
      promptId: promptItem.id,
      promptLabel: promptItem.label,
      prompt: promptItem.prompt
    };

    records.push({
      ...common,
      soundId: bestSound.id,
      soundLabel: bestSound.label,
      metric: "best_generation_sound",
      metricLabel: "最もよかった候補",
      score: bestSound.id
    });
    records.push({
      ...common,
      soundId: bestSound.id,
      soundLabel: bestSound.label,
      metric: "prompt_match",
      metricLabel: "その候補での一致度",
      score: Number(match.value)
    });
    records.push({
      ...common,
      soundId: bestSound.id,
      soundLabel: bestSound.label,
      metric: "sound_quality",
      metricLabel: "その候補での音質",
      score: Number(quality.value)
    });
    records.push({
      ...common,
      soundId: "",
      soundLabel: "",
      metric: "usable_sound_count",
      metricLabel: "使えると思う音の数（3候補中）",
      score: Number(usable.value)
    });
  }

  for (const pair of CONFIG.reconstruction) {
    for (const metric of RECONSTRUCTION_METRICS) {
      const selected = document.querySelector(`input[name="rec_${pair.id}_${metric.key}"]:checked`);
      records.push({
        part: "Part2",
        soundId: pair.id,
        soundLabel: pair.label,
        prompt: "",
        metric: metric.key,
        metricLabel: metric.label,
        score: Number(selected.value)
      });
    }
  }

  return records.map(record => ({
    participantId,
    ...record,
    overallComment: $("overallComment").value.trim()
  }));
}

function validateForm() {
  if (!$("participantId").value.trim()) {
    return "参加者IDを入力してください。";
  }
  if (!$("consent").checked) {
    return "研究参加への同意を確認してください。";
  }

  const requiredGroups = [
    ...CONFIG.generation.prompts.flatMap(promptItem => [
      `best_${promptItem.id}`,
      `match_${promptItem.id}`,
      `quality_${promptItem.id}`,
      `usable_${promptItem.id}`
    ]),
    ...CONFIG.reconstruction.flatMap(pair =>
      RECONSTRUCTION_METRICS.map(metric => `rec_${pair.id}_${metric.key}`)
    )
  ];

  for (const groupName of requiredGroups) {
    if (!document.querySelector(`input[name="${groupName}"]:checked`)) {
      const element = document.querySelector(`input[name="${groupName}"]`);
      element?.closest(".prompt-section, .sound-card, .choice-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return "未回答の項目があります。すべて回答してください。";
    }
  }
  return "";
}

async function submitSurvey() {
  const message = $("formMessage");
  const button = $("submitButton");
  const validationError = validateForm();

  if (validationError) {
    message.textContent = validationError;
    message.classList.add("error");
    return;
  }

  if (!CONFIG.appsScriptUrl || CONFIG.appsScriptUrl.includes("ここにApps Script")) {
    message.textContent = "script.jsのCONFIG.appsScriptUrlにApps ScriptのURLを設定してください。";
    message.classList.add("error");
    return;
  }

  const payload = {
    submittedAt: new Date().toISOString(),
    participantId: $("participantId").value.trim(),
    records: collectRatings()
  };

  button.disabled = true;
  button.textContent = "送信中...";
  message.classList.remove("error");
  message.textContent = "回答を送信しています。画面を閉じずにお待ちください。";

  try {
    // Apps Script ContentServiceへの簡易リクエスト。
    // no-corsでは応答本文を読めないため、保存結果はSheets側で確認します。
    await fetch(CONFIG.appsScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    message.textContent = "送信要求を行いました。回答が保存されたことを確認するまで、この画面を閉じないでください。";
    button.textContent = "送信要求済み";
    button.disabled = true;
  } catch (error) {
    console.error(error);
    message.textContent = "送信時にエラーが発生しました。ネットワークを確認して、もう一度お試しください。";
    message.classList.add("error");
    button.disabled = false;
    button.textContent = "回答を再送信する";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderGeneration();
  renderReconstruction();
  $("submitButton").addEventListener("click", submitSurvey);
});
