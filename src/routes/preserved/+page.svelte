<script lang="ts">
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
    const worldCounts = data.data.split(" ").length;
    const estimateReadingTime = worldCounts/300;
</script>
<div>
    {Math.round(estimateReadingTime)}
</div>
