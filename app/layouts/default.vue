<template>
  <SidebarProvider
    :default-open="false"
    class="antialiased"
  >
    <div class="flex min-h-svh w-full flex-col">
      <NavigationHeaderAppHeader />

      <main
        id="main-content"
        class="flex-1 outline-none"
        tabindex="-1"
      >
        <slot />
      </main>
      <footer class="flex justify-center py-4">
        <Button
          variant="link"
          size="sm"
          class="text-muted-foreground"
          data-cc="show-preferencesModal"
        >
          Cookie settings
        </Button>
      </footer>
    </div>
  </SidebarProvider>
</template>
