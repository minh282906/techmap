LESSONS["vue"] = [
    ["Dùng Vue", "Using Vue", [
      ["ref và computed", "ref and computed",
        "`ref` bọc một giá trị để Vue theo dõi, trong script đọc qua `.value`, trong template thì không cần. `computed` cache lại tới khi dữ liệu nguồn đổi.",
        "`ref` wraps a value so Vue can track it; read `.value` in script but not in templates. `computed` caches until its sources change.",
        [[`<script setup>
import { ref, computed } from "vue";
const items = ref([]);
const left = computed(() => items.value.filter((t) => !t.done).length);
const add = (title) => items.value.push({ id: Date.now(), title, done: false });
</script>

<template>
  <li v-for="t in items" :key="t.id">
    <input type="checkbox" v-model="t.done"> {{ t.title }}
  </li>
  <p v-if="left === 0">All done.</p>
</template>`, ""]]],
      ["Props và emit", "Props and emits",
        "Dữ liệu đi xuống bằng props, sự kiện đi lên bằng emit. `defineModel` gộp cả hai để component hỗ trợ `v-model`.",
        "Data flows down through props and events go up through emits. `defineModel` combines both so a component supports `v-model`.",
        [[`<script setup>
const props = defineProps({ label: { type: String, required: true } });
const emit = defineEmits(["submit"]);
const text = defineModel();
</script>

<template>
  <label>{{ props.label }} <input v-model="text" @keyup.enter="emit('submit')"></label>
</template>`, ""]]],
      ["Composable và watch", "Composables and watch",
        "Composable là hàm dùng lại logic có state, tương đương hook của React nhưng chỉ chạy một lần khi setup. `watch` dùng cho side effect, đừng dùng để tính giá trị.",
        "A composable is a function that reuses stateful logic, like a React hook but run once at setup. Use `watch` for side effects, not to compute values.",
        [[`export function useUser(id) {
  const user = ref(null);
  watch(id, async (value, _, onCleanup) => {
    const control = new AbortController();
    onCleanup(() => control.abort());
    user.value = await (await fetch(\`/api/users/\${value}\`, { signal: control.signal })).json();
  }, { immediate: true });
  return { user };
}`, ""]]]
    ]]
];
