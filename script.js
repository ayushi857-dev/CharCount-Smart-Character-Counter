    const $ = id => document.getElementById(id);
    const text = $("text");
    const limitSel = $("limit");
    let lastCounts = {};

    function countWords(s) { const t = s.trim(); return t ? t.split(/\s+/).length : 0; }
    function countSentences(s) { const m = s.match(/[^.!?]+[.!?]+/g); return m ? m.length : (s.trim() ? 1 : 0); }

    function bump(id, value) {
      const el = $(id);
      if (lastCounts[id] !== value) {
        el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
      }
      el.textContent = value;
      lastCounts[id] = value;
    }

    function update() {
      const s = text.value;
      const limit = +limitSel.value;
      const chars = s.length;
      const words = countWords(s);
      const sentences = countSentences(s);
      const noSpace = s.replace(/\s/g, "").length;
      const seconds = Math.max(0, Math.round(words / 200 * 60));

      bump("chars", chars); bump("nospace", noSpace); bump("words", words); bump("sent", sentences);
      $("hint").textContent = seconds ? `Reading time: about ${seconds < 60 ? seconds + " sec" : Math.round(seconds / 60) + " min"}` : "Reading time: 0 sec";

      if (limit) {
        const pct = Math.min(100, chars / limit * 100);
        const over = chars > limit;
        $("bar").style.width = pct + "%";
        $("bar").classList.toggle("over", over);
        text.classList.toggle("over", over);
        $("hint").classList.toggle("over", over);
        if (over) $("hint").textContent = `Over the limit by ${chars - limit} characters`;
      } else {
        $("bar").style.width = "0%";
        text.classList.remove("over");
        $("hint").classList.remove("over");
      }
    }

    text.addEventListener("input", update);
    limitSel.addEventListener("change", update);
    $("copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(text.value); } catch {}
      $("copy").textContent = "Copied ✓"; setTimeout(() => $("copy").textContent = "Copy text", 1200);
    });
    $("clear").addEventListener("click", () => { text.value = ""; update(); text.focus(); });
    update();
  
