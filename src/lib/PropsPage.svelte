<script lang="ts">
    const {title, status} = $props<{
        title: string;
        status: boolean;
        type: string
    }>();
</script>

<h1>{title}</h1>
<p>Status: {status ? 'Active' : 'Inactive'}</p>