<script lang="ts">
	import type { PageProps } from './$types';
    import type { RandomNumResponse } from '$lib/types/api';

	let { data }: PageProps = $props();

	let clientRandom = $state<number | null>(0);

	async function fetchRandom() {
		const res = await fetch('/api/random-num?min=10&max=20');        
		const response = await res.json();
        const result: RandomNumResponse = response;
        clientRandom = result.random;
	}

    //Test hàm fallback của +server.ts
    async function addRandom() 
    {
        const res = await fetch('api/random-num', {
            method: 'POST'
        });
        const data = await res.json();
        console.log(data);
    }

</script>

<h1>Page Server Data:</h1>
<p>{data.serverMessage}</p>

<h1>Random Number from API:</h1>
<button onclick={fetchRandom}>Lấy số ngẫu nhiên</button>
<p>{clientRandom}</p>
<button onclick={addRandom}>Test fallback function</button>
