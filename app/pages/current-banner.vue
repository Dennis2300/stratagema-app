<template>
  <section class="max-w-7xl mx-auto pt-24 pb-4 px-4 md:px-0">
    <figure
      class="relative h-48 w-full overflow-hidden border border-white/25 rounded-lg"
    >
      <img
        class="w-full h-full object-center object-cover"
        src="https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2025/01/14/237301566/17a99dc92e113ac0eb8542099b12cdd0_7647289234785786678.png?x-oss-process=image%2Fformat%2Cwebp"
        alt="Stratagema"
      />
      <div class="absolute top-0 left-0 w-full h-full bg-black/45"></div>
      <figcaption
        class="absolute top-0 left-0 h-full w-full flex flex-col justify-center items-center text-center"
      >
        <h1>Current Banner</h1>
        <p class="text-sm my-2">
          See who is currently available to wish for...
        </p>
      </figcaption>
    </figure>
  </section>

  <section class="max-w-7xl mx-auto px-4 md:px-0 pb-24">
    <div v-if="pending" class="h-100 flex justify-center items-center">
      <div class="loader"></div>
    </div>

    <div v-else-if="error">
      <ErrorMessage :error="error" />
    </div>

    <template v-else>
      <article
        v-for="banner in current_banner"
        :key="banner.id"
        class="relative overflow-hidden p-6"
      >
        <div class="relative flex flex-col items-center">
          <!-- Characters -->
          <h2 class="mb-6 text-sm uppercase tracking-[0.3em] text-white/60">
            Featured characters
          </h2>

          <div class="w-full flex flex-wrap justify-center gap-8 md:gap-12">
            <NuxtLink
              v-for="c in banner.characters"
              :to="`/characters/${c.character_id.id}-${slugify(c.character_id.name)}`"
              target="_blank"
            >
              <figure
                :key="c.character_id.id ?? c.character_id.name"
                class="group flex flex-col items-center gap-3"
              >
                <div class="relative">
                  <img
                    class="relative w-32 h-32 rounded-2xl object-cover transition duration-300 group-hover:-translate-y-2 group-hover:scale-105"
                    :class="`rarity-${c.character_id.rarity}`"
                    :src="c.character_id.img_url"
                    :alt="c.character_id.name"
                  />
                </div>
                <figcaption>
                  <p
                    class="font-genshin text-white/80 transition-colors group-hover:text-amber-300"
                  >
                    {{ c.character_id.name }}
                  </p>
                </figcaption>
              </figure>
            </NuxtLink>
          </div>

          <!-- Divider -->
          <div
            class="my-5 h-px w-full bg-linear-to-r from-transparent via-white/20 to-transparent"
          ></div>

          <h1
            class="text-3xl md:text-4xl font-bold bg-linear-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent"
          >
            Banner ends in...
          </h1>

          <!-- Countdown -->
          <div class="flex gap-3 md:gap-5 my-8">
            <div
              v-for="unit in getCountdown(banner.end_date)"
              :key="unit.label"
              class="w-20 md:w-24 rounded-2xl border border-white/10 bg-white/5 py-4 text-center shadow-lg shadow-black/20 ring-1 ring-inset ring-white/5"
            >
              <span class="countdown font-mono text-4xl md:text-5xl">
                <span
                  :style="{ '--value': unit.value }"
                  aria-live="polite"
                  :aria-label="String(unit.value)"
                >
                  {{ unit.value }}
                </span>
              </span>
              <span
                class="mt-1 block text-[0.65rem] uppercase tracking-widest text-white/50"
              >
                {{ unit.label }}
              </span>
            </div>
          </div>

          <!-- Progress -->
          <div class="w-full max-w-xl">
            <div class="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                class="h-full rounded-full bg-linear-to-r from-amber-300 to-orange-500 transition-all duration-1000"
                :style="{ width: getProgress(banner) + '%' }"
              ></div>
            </div>
            <div class="mt-2 flex justify-between text-xs text-white/50">
              <span>{{ formatDate(banner.start_date) }}</span>
              <span>{{ formatDate(banner.end_date) }}</span>
            </div>
          </div>
        </div>
      </article>
    </template>
  </section>
</template>

<script setup>
const supabase = useSupabaseClient();

const {
  data: current_banner,
  pending,
  error,
} = useAsyncData("current_banner", async () => {
  const { data, error } = await supabase
    .schema("genshin_impact")
    .from("current_banners")
    .select(
      "id, start_date, end_date, characters:current_banner_character(id, current_banner_id, character_id(id, name, rarity, img_url), order)",
    );
  if (error) throw error;

  return data;
});

const now = ref(0);
let timer;

onMounted(() => {
  now.value = Date.now();
  timer = setInterval(() => (now.value = Date.now()), 1000);
});
onUnmounted(() => clearInterval(timer));

function getCountdown(endTime) {
  const diff = now.value
    ? Math.max(0, new Date(endTime).getTime() - now.value)
    : 0;
  const total = Math.floor(diff / 1000);

  return [
    { label: "days", value: Math.floor(total / 86400) },
    { label: "hours", value: Math.floor((total % 86400) / 3600) },
    { label: "min", value: Math.floor((total % 3600) / 60) },
    { label: "sec", value: total % 60 },
  ];
}

function getProgress(banner) {
  if (!now.value) return 0;
  const start = new Date(banner.start_date).getTime();
  const end = new Date(banner.end_date).getTime();
  return Math.min(
    100,
    Math.max(0, ((now.value - start) / (end - start)) * 100),
  );
}

function formatDate(date) {
  return (
    new Date(date).toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC", // keeps server and client output identical (no hydration mismatch)
    }) + " UTC"
  );
}
</script>
