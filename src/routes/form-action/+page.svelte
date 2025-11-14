<script lang="ts">
    import { enhance } from "$app/forms";
    import type { PageProps } from "./$types";
    let { form }:PageProps = $props();
</script>

<form method="POST" >
	<label>
		Username
		<input name="name" type="text">
	</label>
	<label>
		Password
		<input name="password" type="password">
	</label>
	<button>Log in</button>
</form>