<template>
  <div
    class="drawer fixed inset-0 grid-rows-[minmax(0,1fr)] overflow-hidden lg:drawer-open"
  >
    <input id="my-drawer-4" type="checkbox" class="drawer-toggle" />

    <!-- Right column-->
    <div class="drawer-content flex h-full min-h-0 flex-col overflow-hidden">
      <nav class="navbar w-full shrink-0 bg-base-200">
        <label
          for="my-drawer-4"
          aria-label="open sidebar"
          class="btn btn-square btn-ghost drawer-button lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            stroke-linejoin="round"
            stroke-linecap="round"
            stroke-width="2"
            fill="none"
            stroke="currentColor"
            class="my-1.5 inline-block size-4"
          >
            <path
              d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"
            ></path>
            <path d="M9 4v16"></path>
            <path d="M14 10l2 2l-2 2"></path>
          </svg>
        </label>
        <div class="px-4 uppercase font-genshin">Stratagema</div>
        <div class="bg-white w-1 h-fit"></div>
      </nav>

      <!-- scrollable area -->
      <main class="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-l border-white/25">
        <NuxtPage />
      </main>
    </div>

    <!-- Sidebar -->
    <div class="drawer-side z-40">
      <label
        for="my-drawer-4"
        aria-label="close sidebar"
        class="drawer-overlay"
      ></label>
      <div class="flex h-full w-42 md:w-48 flex-col bg-base-200">
        <img class="w-fit" src="/favicon.webp" alt="" />
        <div class="text-center text-xl uppercase font-genshin">Stratagema</div>
        <div class="divider mt-0 px-2"></div>
        <ul class="menu w-full grow flex-nowrap overflow-y-auto space-y-2">
          <li v-for="route in routes" :key="route.path">
            <NuxtLink :to="route.path" active-class="menu-active">
              {{ route.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const routes = ref([
  { name: "Home", path: "/", desc: "Homepage" },
  {
    name: "Characters",
    path: "/characters",
    desc: "Browse all playable characters",
  },
  {
    name: "Weapons",
    path: "/weapons",
    desc: "Explore all weapons and their stats",
  },
  {
    name: "Artifacts",
    path: "/artifacts",
    desc: "Find the best artifact sets and bonuses",
  },
  {
    name: "Redeem Codes",
    path: "/redeem-codes",
    desc: "Get the latest active redeem codes and rewards",
  },
]);
</script>
