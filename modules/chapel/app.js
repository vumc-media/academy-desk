const CONFIG = window.CHAPEL_CONFIG;
const $ = (id) => document.getElementById(id);

const curriculum = [
  ["2026-08-06","New Beginnings","Creation","Genesis 1","God made everything.","Genesis 1:31 — God saw everything He had made, and it was very good.","Creation Relay","Creation picture cards\nCones",["My God Is So Big","Creation Bible Story"]],
  ["2026-08-13","God Knows Me","Psalm 139","Psalm 139","God knows me and loves me.","Psalm 139:14 — I am fearfully and wonderfully made.","All About Me sharing circle","Mirror\nName cards",["Jesus Loves Me","Psalm 139 Bible Story"]],
  ["2026-08-20","Following Jesus","Jesus Calls the Disciples","Matthew 4:18–22","I can follow Jesus every day.","Matthew 4:19 — Come, follow me.","Follow the Leader","Open floor space",["I Have Decided to Follow Jesus","Jesus Calls His Disciples"]],
  ["2026-08-27","Loving Others","The Good Samaritan","Luke 10:25–37","Jesus wants me to be kind.","Luke 10:27 — Love your neighbor as yourself.","Kindness Challenge","Kindness cards",["They’ll Know We Are Christians","The Good Samaritan"]],
  ["2026-09-03","Trusting God","Noah’s Ark","Genesis 6–9","I can trust God.","Proverbs 3:5 — Trust in the Lord with all your heart.","Animal Charades","Animal cards",["Rise and Shine","Noah’s Ark Bible Story"]],
  ["2026-09-10","Courage","David and Goliath","1 Samuel 17","God helps me be brave.","Joshua 1:9 — Be strong and courageous.","Sling Toss","Soft beanbags\nTargets",["Only a Boy Named David","David and Goliath"]],
  ["2026-09-17","God Provides","Elijah and the Widow","1 Kings 17","God takes care of me.","Philippians 4:19 — God will meet all your needs.","Provision Puzzle","Simple puzzle pieces",["He’s Got the Whole World","Elijah and the Widow"]],
  ["2026-09-24","Thankfulness","The Ten Lepers","Luke 17:11–19","I can thank God.","Psalm 107:1 — Give thanks to the Lord.","Gratitude Circle","Thank-you cards",["Give Thanks","The Ten Lepers"]],
  ["2026-10-01","God Helps Us","Moses Parts the Red Sea","Exodus 14","God makes a way.","Exodus 14:14 — The Lord will fight for you.","Sea Crossing Relay","Blue fabric\nCones",["Pharaoh Pharaoh","Moses and the Red Sea"]],
  ["2026-10-08","Faith","Daniel in the Lions’ Den","Daniel 6","I can keep trusting God.","Daniel 6:23 — He trusted in his God.","Lion Freeze Tag","Open floor space",["Dare to Be a Daniel","Daniel in the Lions’ Den"]],
  ["2026-10-15","Forgiveness","Joseph Forgives His Brothers","Genesis 45","God helps me forgive.","Ephesians 4:32 — Forgive each other.","Forgiveness Skit","Simple costume pieces",["Freely, Freely","Joseph Forgives His Brothers"]],
  ["2026-10-22","God’s Protection","The Fiery Furnace","Daniel 3","God is with me.","Isaiah 41:10 — Do not fear, for I am with you.","Fire Dodge","Red and orange scarves",["Our God Is an Awesome God","The Fiery Furnace"]],
  ["2026-10-29","Light Over Darkness","Jesus Is the Light","John 8:12","Jesus is the light.","John 8:12 — I am the light of the world.","Glow Stick Hide and Seek","Glow sticks",["This Little Light of Mine","Jesus Is the Light"]],
  ["2026-11-05","Serving Others","Jesus Washes the Disciples’ Feet","John 13:1–17","Jesus teaches me to serve.","Mark 10:45 — Jesus came to serve.","Helping Hands Relay","Towels\nSmall bins",["Make Me a Servant","Jesus Washes Feet"]],
  ["2026-11-12","Generosity","The Widow’s Offering","Mark 12:41–44","I can share what I have.","2 Corinthians 9:7 — God loves a cheerful giver.","Sharing Game","Toy food or blocks",["Give It Away","The Widow’s Offering"]],
  ["2026-11-19","Thankfulness","Psalm 100","Psalm 100","I can praise and thank God.","Psalm 100:4 — Give thanks to Him.","Thankful Tree","Paper leaves\nMarkers",["Give Thanks with a Grateful Heart","Psalm 100 for Kids"]],
  ["2026-11-26","Thanksgiving Break","No Chapel","","Families can practice gratitude together.","","Optional family gratitude activity","",[]],
  ["2026-12-03","Promise of a Savior","Isaiah’s Prophecy","Isaiah 9:6","God promised to send Jesus.","Isaiah 9:6 — A child is born to us.","Prophecy Match","Picture cards",["O Come, O Come Emmanuel","Isaiah’s Promise"]],
  ["2026-12-10","The Angel’s Message","The Angel Visits Mary","Luke 1:26–38","Mary trusted God’s plan.","Luke 1:37 — Nothing is impossible with God.","Messenger Relay","Message cards",["Away in a Manger","The Angel Visits Mary"]],
  ["2026-12-17","The Birth of Jesus","The Nativity","Luke 2:1–20","Jesus is God’s greatest gift.","Luke 2:11 — A Savior has been born.","Nativity Role Play","Simple nativity props",["Away in a Manger","The Birth of Jesus"]],
  ["2026-12-24","Christmas Eve","The Shepherds Visit Jesus","Luke 2:8–20","The good news of Jesus is for everyone.","Luke 2:10 — I bring you good news of great joy.","Shepherd Search","Toy sheep",["Joy to the World","The Shepherds Visit Jesus"]],
  ["2026-12-31","New Year Reflection","New Creation","2 Corinthians 5:17","Jesus helps me begin again.","2 Corinthians 5:17 — The new has come.","New Year Goals Toss","Soft ball\nGoal cards",["I’ve Got the Joy","New Creation for Kids"]]
];

function basePlans() {
  return curriculum.map((x, idx) => ({
    id: idx + 1,
    date: x[0],
    theme: x[1],
    story: x[2],
    scripture: x[3],
    bigIdea: x[4],
    memory: x[5],
    game: x[6],
    supplies: x[7],
    status: x[2] === "No Chapel" ? "Completed" : "Planning",
    notes: "Keep chapel between 20–30 minutes. Rotate student helpers for prayer, reading, or leading songs.",
    media: x[8].map((title, i) => ({
      id: `${idx}-${i}`,
      type: i === 0 ? "Song" : "Bible Story",
      title,
      url: ""
    })),
    resources: [],
    comments: []
  }));
}

let plans = loadLocalPlans();
let selectedId = plans[0].id;

/* ========================================
   LOCAL CACHE
======================================== */

function loadLocalPlans() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);
    return saved ? JSON.parse(saved) : basePlans();
  } catch {
    return basePlans();
  }
}

function cachePlans() {
  localStorage.setItem(CONFIG.storageKey, JSON.stringify(plans));
}

function hasGasUrl() {
  return Boolean(
    CONFIG.gasWebAppUrl &&
    !CONFIG.gasWebAppUrl.includes("PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE")
  );
}

/* ========================================
   SHARED GAS STORAGE
======================================== */

async function saveSharedPlan(plan) {
  if (!hasGasUrl()) {
    throw new Error("Google Apps Script URL is not configured.");
  }

  await fetch(CONFIG.gasWebAppUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
      action: "savePlan",
      plan
    })
  });
}

async function savePlans(showToast = true) {
  cachePlans();

  if (!hasGasUrl()) {
    if (showToast) {
      toast("Saved locally — GAS URL needed");
    }
    return;
  }

  try {
    await saveSharedPlan(selectedPlan());

    if (showToast) {
      toast("Shared plan saved");
    }
  } catch (error) {
    console.error(error);

    if (showToast) {
      toast("Saved locally; shared save failed");
    }
  }
}

function jsonpRequest(params = {}) {
  return new Promise((resolve, reject) => {
    if (!hasGasUrl()) {
      reject(new Error("GAS URL is not configured."));
      return;
    }

    const callbackName =
      `chapelJsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    const script = document.createElement("script");

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("Shared planner request timed out."));
    }, 12000);

    function cleanup() {
      clearTimeout(timeout);

      try {
        delete window[callbackName];
      } catch {}

      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    }

    window[callbackName] = data => {
      cleanup();
      resolve(data);
    };

    const url = new URL(CONFIG.gasWebAppUrl);

    Object.entries({
      ...params,
      callback: callbackName,
      _: Date.now()
    }).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    script.onerror = () => {
      cleanup();
      reject(new Error("Unable to reach shared planner."));
    };

    script.src = url.toString();
    document.head.appendChild(script);
  });
}

async function loadSharedPlans() {
  if (!hasGasUrl()) {
    console.warn("Chapel Planner is using local data because GAS is not configured.");
    return;
  }

  try {
    const result = await jsonpRequest({
      action: "loadPlans"
    });

    if (!result || !result.ok || !Array.isArray(result.plans)) {
      throw new Error(
        result?.error || "Invalid shared planner response."
      );
    }

    const sharedById = new Map(
      result.plans.map(plan => [String(plan.id), plan])
    );

    plans = plans.map(localPlan => {
      const shared = sharedById.get(String(localPlan.id));

      if (!shared) {
        return localPlan;
      }

      return {
        ...localPlan,
        ...shared,
        media: Array.isArray(shared.media)
          ? shared.media
          : localPlan.media,
        resources: Array.isArray(shared.resources)
          ? shared.resources
          : localPlan.resources,
        comments: Array.isArray(shared.comments)
          ? shared.comments
          : localPlan.comments
      };
    });

    cachePlans();
    renderAll();

    if (result.plans.length) {
      toast("Shared chapel plans loaded");
    }

  } catch (error) {
    console.error("Unable to load shared chapel plans:", error);
    toast("Using local chapel data");
  }
}

/* ========================================
   GENERAL HELPERS
======================================== */

function selectedPlan() {
  const plan = plans.find(p => p.id === selectedId);

  if (plan) {
    if (!Array.isArray(plan.media)) {
      plan.media = [];
    }

    if (!Array.isArray(plan.resources)) {
      plan.resources = [];
    }

    if (!Array.isArray(plan.comments)) {
      plan.comments = [];
    }
  }

  return plan;
}

function formatDate(dateStr) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: CONFIG.timezone
  }).format(new Date(`${dateStr}T12:00:00`));
}

function monthYear(dateStr) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: CONFIG.timezone
  }).format(new Date(`${dateStr}T12:00:00`)).toUpperCase();
}

function extractYouTubeId(url) {
  if (!url) return "";

  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );

  return m ? m[1] : "";
}

function escapeHtml(str = "") {
  return String(str).replace(
    /[&<>'"]/g,
    c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    }[c])
  );
}

function toast(message) {
  const el = $("toast");

  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => {
    el.classList.remove("show");
  }, 2200);
}

/* ========================================
   PLAN LIST
======================================== */

function renderPlanList() {
  $("planList").innerHTML = plans.map(p => `
    <button
      class="plan-item ${p.id === selectedId ? "active" : ""}"
      data-id="${p.id}"
    >
      <span class="plan-date">${formatDate(p.date)}</span>
      <span class="plan-name">${escapeHtml(p.theme)}</span>
      <span class="plan-meta">${escapeHtml(p.status)}</span>
    </button>
  `).join("");

  document.querySelectorAll(".plan-item").forEach(btn => {
    btn.addEventListener("click", () => {
      captureForm();
      cachePlans();

      selectedId = Number(btn.dataset.id);
      renderAll();
    });
  });
}

/* ========================================
   MEDIA
======================================== */

function renderMedia(plan) {
  $("mediaList").innerHTML = plan.media.length
    ? plan.media.map(m => {
        const yt = extractYouTubeId(m.url);

        return `
          <div class="media-card" data-media-id="${m.id}">

            <div class="media-thumb">
              ${
                yt
                  ? `<img src="https://img.youtube.com/vi/${yt}/mqdefault.jpg" alt="Video thumbnail">`
                  : "YouTube"
              }
            </div>

            <div class="media-fields">

              <div class="media-type-row">

                <select class="media-type">
                  <option ${m.type === "Song" ? "selected" : ""}>Song</option>
                  <option ${m.type === "Bible Story" ? "selected" : ""}>Bible Story</option>
                  <option ${m.type === "Other" ? "selected" : ""}>Other</option>
                </select>

                <input
                  class="media-title"
                  value="${escapeHtml(m.title)}"
                  placeholder="Title"
                >

              </div>

              <input
                class="media-url"
                value="${escapeHtml(m.url)}"
                placeholder="Paste YouTube link"
              >

            </div>

            <div class="media-actions">

              ${
                m.url
                  ? `<a
                       class="btn action-open small link-btn"
                       href="${escapeHtml(m.url)}"
                       target="_blank"
                       rel="noopener"
                     >Open</a>`
                  : ""
              }

              <button
                class="btn action-delete small remove-media"
                type="button"
              >
                Remove
              </button>

            </div>

          </div>
        `;
      }).join("")
    : `<p class="empty">No media added yet.</p>`;

  document.querySelectorAll(".media-card").forEach(card => {
    const id = card.dataset.mediaId;

    card.querySelector(".remove-media").addEventListener("click", async () => {
      captureForm();

      const p = selectedPlan();

      p.media = p.media.filter(
        m => String(m.id) !== String(id)
      );

      renderMedia(p);

      await savePlans(false);
    });
  });
}

/* ========================================
   RESOURCES
======================================== */

function safeWebUrl(url = "") {
  try {
    const parsed = new URL(url);

    return ["http:", "https:"].includes(parsed.protocol)
      ? parsed.href
      : "";
  } catch {
    return "";
  }
}

function resourceIcon(type = "Website") {
  return ({
    "PDF": "PDF",
    "Coloring Page": "COLOR",
    "Craft": "CRAFT",
    "Worksheet": "SHEET",
    "Lesson Plan": "LESSON",
    "Printable": "PRINT",
    "Website": "LINK",
    "Other": "FILE"
  })[type] || "LINK";
}

function renderResources(plan) {
  if (!Array.isArray(plan.resources)) {
    plan.resources = [];
  }

  $("resourceList").innerHTML = plan.resources.length
    ? plan.resources.map(r => {
        const safeUrl = safeWebUrl(r.url);

        return `
          <div
            class="resource-card"
            data-resource-id="${escapeHtml(String(r.id))}"
          >

            <div class="resource-icon">
              ${resourceIcon(r.type)}
            </div>

            <div class="resource-summary">

              ${
                r.folder
                  ? `<span class="resource-folder">${escapeHtml(r.folder)}</span>`
                  : ""
              }

              <h4>${escapeHtml(r.title || "Untitled Resource")}</h4>

              <p>
                <strong>${escapeHtml(r.type || "Website")}</strong>
              </p>

              ${
                r.notes
                  ? `<p>${escapeHtml(r.notes)}</p>`
                  : ""
              }

              ${
                r.url
                  ? `<p class="resource-url-text">${escapeHtml(r.url)}</p>`
                  : ""
              }

            </div>

            <div class="resource-actions">

              ${
                safeUrl
                  ? `<a
                       class="btn action-open small link-btn"
                       href="${escapeHtml(safeUrl)}"
                       target="_blank"
                       rel="noopener noreferrer"
                     >Open</a>`
                  : ""
              }

              <button
                class="btn action-edit small edit-resource"
                type="button"
              >
                Edit
              </button>

              <button
                class="btn action-delete small remove-resource"
                type="button"
              >
                Delete
              </button>

            </div>

          </div>
        `;
      }).join("")
    : `
      <p class="empty">
        No lesson resources added yet.
        Select <strong>+ Add Resource</strong> to save a PDF,
        coloring page, craft, lesson, printable, or ministry website.
      </p>
    `;

  document.querySelectorAll(".resource-card").forEach(card => {
    const id = card.dataset.resourceId;

    card.querySelector(".edit-resource").addEventListener("click", () => {
      openResourceModal(id);
    });

    card.querySelector(".remove-resource").addEventListener("click", async () => {
      const p = selectedPlan();

      const item = p.resources.find(
        r => String(r.id) === String(id)
      );

      if (!confirm(`Delete “${item?.title || "this resource"}”?`)) {
        return;
      }

      p.resources = p.resources.filter(
        r => String(r.id) !== String(id)
      );

      renderResources(p);

      await savePlans(false);

      toast("Resource deleted");
    });
  });
}

function openResourceModal(resourceId = "") {
  captureForm();

  const p = selectedPlan();

  if (!Array.isArray(p.resources)) {
    p.resources = [];
  }

  const resource = p.resources.find(
    r => String(r.id) === String(resourceId)
  );

  $("resourceModalTitle").textContent =
    resource ? "Edit Resource" : "Add Resource";

  $("resourceEditId").value =
    resource ? resource.id : "";

  $("resourceFolderInput").value =
    resource?.folder || p.theme || "";

  $("resourceTitleInput").value =
    resource?.title || "";

  $("resourceTypeInput").value =
    resource?.type || "Website";

  $("resourceUrlInput").value =
    resource?.url || "";

  $("resourceNotesInput").value =
    resource?.notes || "";

  $("resourceModal").classList.remove("hidden");

  setTimeout(() => {
    $("resourceTitleInput").focus();
  }, 0);
}

function closeResourceModal() {
  $("resourceModal").classList.add("hidden");
  $("resourceForm").reset();
  $("resourceEditId").value = "";
}

/* ========================================
   COMMENTS
======================================== */

function renderComments(plan) {
  $("commentsList").innerHTML = plan.comments.length
    ? plan.comments.map(c => `
        <div class="comment">
          <strong>${escapeHtml(c.name)}</strong>
          <div>${escapeHtml(c.text)}</div>
          <small>${escapeHtml(c.when)}</small>
        </div>
      `).join("")
    : `<p class="empty">No comments yet.</p>`;
}

/* ========================================
   MAIN RENDER
======================================== */

function renderAll() {
  const p = selectedPlan();

  if (!p) {
    return;
  }

  renderPlanList();

  $("monthLabel").textContent = monthYear(p.date);
  $("planTitle").textContent = p.theme;
  $("planDate").textContent = `${formatDate(p.date)} • ${CONFIG.chapelTime}`;

  $("themeInput").value = p.theme;
  $("storyInput").value = p.story;
  $("scriptureInput").value = p.scripture;
  $("bigIdeaInput").value = p.bigIdea;
  $("memoryInput").value = p.memory;
  $("gameInput").value = p.game;
  $("suppliesInput").value = p.supplies;
  $("notesInput").value = p.notes;
  $("statusSelect").value = p.status;

  renderMedia(p);
  renderResources(p);
  renderComments(p);
}

/* ========================================
   CAPTURE FORM
======================================== */

function captureForm() {
  const p = selectedPlan();

  if (!p) {
    return;
  }

  p.theme = $("themeInput").value.trim();
  p.story = $("storyInput").value.trim();
  p.scripture = $("scriptureInput").value.trim();
  p.bigIdea = $("bigIdeaInput").value.trim();
  p.memory = $("memoryInput").value.trim();
  p.game = $("gameInput").value.trim();
  p.supplies = $("suppliesInput").value.trim();
  p.notes = $("notesInput").value.trim();
  p.status = $("statusSelect").value;

  document.querySelectorAll(".media-card").forEach(card => {
    const m = p.media.find(
      x => String(x.id) === String(card.dataset.mediaId)
    );

    if (m) {
      m.type =
        card.querySelector(".media-type").value;

      m.title =
        card.querySelector(".media-title").value.trim();

      m.url =
        card.querySelector(".media-url").value.trim();
    }
  });

  if (!Array.isArray(p.resources)) {
    p.resources = [];
  }

  if (!Array.isArray(p.comments)) {
    p.comments = [];
  }
}

/* ========================================
   SAVE BUTTON
======================================== */

$("saveBtn").addEventListener("click", async () => {
  captureForm();

  await savePlans(true);

  renderAll();
});

/* ========================================
   ADD MEDIA
======================================== */

$("addMediaBtn").addEventListener("click", () => {
  captureForm();

  const p = selectedPlan();

  p.media.push({
    id: `${Date.now()}`,
    type: "Song",
    title: "",
    url: ""
  });

  renderMedia(p);
});

/* ========================================
   RESOURCE EVENTS
======================================== */

$("addResourceBtn").addEventListener("click", () => {
  openResourceModal();
});

$("closeResourceModalBtn").addEventListener(
  "click",
  closeResourceModal
);

$("cancelResourceBtn").addEventListener(
  "click",
  closeResourceModal
);

$("resourceModal").addEventListener("click", event => {
  if (event.target === $("resourceModal")) {
    closeResourceModal();
  }
});

$("resourceForm").addEventListener("submit", async event => {
  event.preventDefault();

  const url = safeWebUrl(
    $("resourceUrlInput").value.trim()
  );

  if (!url) {
    toast("Enter a complete http or https link");
    return;
  }

  const p = selectedPlan();

  const editId = $("resourceEditId").value;

  const data = {
    id: editId || `${Date.now()}`,
    folder: $("resourceFolderInput").value.trim(),
    title: $("resourceTitleInput").value.trim(),
    type: $("resourceTypeInput").value,
    url,
    notes: $("resourceNotesInput").value.trim()
  };

  if (!data.title) {
    toast("Add a resource title");
    return;
  }

  const index = p.resources.findIndex(
    r => String(r.id) === String(editId)
  );

  if (index >= 0) {
    p.resources[index] = data;
  } else {
    p.resources.push(data);
  }

  await savePlans(false);

  renderResources(p);
  closeResourceModal();

  toast(
    index >= 0
      ? "Resource updated"
      : "Resource added"
  );
});

/* ========================================
   COMMENTS
======================================== */

$("addCommentBtn").addEventListener("click", async () => {
  const name = $("commentName").value.trim();
  const text = $("commentText").value.trim();

  if (!name || !text) {
    toast("Add your name and message");
    return;
  }

  captureForm();

  selectedPlan().comments.push({
    name,
    text,
    when: new Date().toLocaleString()
  });

  $("commentText").value = "";

  renderComments(selectedPlan());

  await savePlans(false);

  toast("Comment posted");
});

/* ========================================
   RESET
======================================== */

$("resetBtn").addEventListener("click", async () => {
  if (
    !confirm(
      "Reset all chapel plans to the original sample curriculum? This also removes shared saved changes."
    )
  ) {
    return;
  }

  plans = basePlans();
  selectedId = plans[0].id;

  cachePlans();
  renderAll();

  if (!hasGasUrl()) {
    toast("Sample curriculum restored locally");
    return;
  }

  try {
    await fetch(CONFIG.gasWebAppUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "resetPlans"
      })
    });

    toast("Shared chapel plans reset");

  } catch (error) {
    console.error(error);
    toast("Local plans reset; shared reset failed");
  }
});

/* ========================================
   EMAIL
======================================== */

function emailPayload(plan, sender, message) {
  return {
    action: "emailPlan",
    sender,
    message,
    plan: {
      date: plan.date,
      formattedDate: formatDate(plan.date),
      chapelTime: CONFIG.chapelTime,
      status: plan.status,
      theme: plan.theme,
      story: plan.story,
      scripture: plan.scripture,
      bigIdea: plan.bigIdea,
      memory: plan.memory,
      game: plan.game,
      supplies: plan.supplies,
      notes: plan.notes,
      media: plan.media || [],
      resources: plan.resources || [],
      comments: plan.comments || []
    }
  };
}

function openEmailModal() {
  captureForm();
  cachePlans();

  $("emailModalTitle").textContent =
    `Email ${selectedPlan().theme}`;

  $("emailModal").classList.remove("hidden");

  setTimeout(() => {
    $("emailSenderInput").focus();
  }, 0);
}

function closeEmailModal() {
  $("emailModal").classList.add("hidden");
}

$("emailPlanBtn").addEventListener(
  "click",
  openEmailModal
);

$("closeEmailModalBtn").addEventListener(
  "click",
  closeEmailModal
);

$("cancelEmailBtn").addEventListener(
  "click",
  closeEmailModal
);

$("emailModal").addEventListener("click", event => {
  if (event.target === $("emailModal")) {
    closeEmailModal();
  }
});

$("emailForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!hasGasUrl()) {
    toast("Add the GAS web app URL in config.js");
    return;
  }

  const sender =
    $("emailSenderInput").value.trim();

  const message =
    $("emailMessageInput").value.trim();

  if (!sender) {
    toast("Add your name");
    return;
  }

  captureForm();
  cachePlans();

  const button = $("sendEmailBtn");

  button.disabled = true;
  button.textContent = "Sending…";

  try {
    await fetch(CONFIG.gasWebAppUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(
        emailPayload(
          selectedPlan(),
          sender,
          message
        )
      )
    });

    closeEmailModal();

    $("emailMessageInput").value = "";

    toast("Chapel plan sent");

  } catch (error) {
    console.error(error);

    toast("Unable to send plan");

  } finally {
    button.disabled = false;
    button.textContent = "Send Plan";
  }
});

/* ========================================
   ESCAPE KEY
======================================== */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeResourceModal();
    closeEmailModal();
  }
});

/* ========================================
   STARTUP
======================================== */

renderAll();
loadSharedPlans();
