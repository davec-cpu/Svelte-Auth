<script lang="ts">
    import Error from "../../advanced-routing/error-route/+error.svelte";
    import type { Snapshot } from "./$types";

    let name = $state("");
    let email = $state("");
    let status = $state('active');

    export const snapshot: Snapshot<{
        name: string;
        email: string;
        status: string;
    }> = {
        capture: () => ({
            name,
            email,
            status
        }),
        restore: (value) => {
            if(!value) return;
            name = value.name;
            email = value.email;
            status = value.status;
        }
    };

    const handleSubmit = (event: Event) => {
        event.preventDefault();
        console.log('Form submitted', {name, email, status});
        name = '';
        email = '';
        status = 'active';
    }
</script>

<h1>Contact Form</h1>

<form on:submit={handleSubmit}>
    <label>
        Name: 
        <input type="text" bind:value={name} />
    </label>
    <br/>

    <label>
        Email:
        <input type="text" bind:value={email}/>
    </label>
    <br/>

    <label>
        Status:
        <input type="radio" name="status" value="active" bind:group={status} /> Active
        <input type="radio" name="status" value="inactive" bind:group={status} />Inactive
    </label>
</form> 