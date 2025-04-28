<template>
  <div class="grid grid-rows-[auto_1fr] h-full py-4">
    <header>
      <BaseLogo />
    </header>
    <BaseContainer inner-classes="flex-col gap-10 h-full">
      <slot />
    </BaseContainer>
  </div>
</template>
