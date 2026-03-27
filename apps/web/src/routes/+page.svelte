<script lang="ts">
	import { Canvas, T } from '@threlte/core';

	let { data } = $props();
</script>

<div class="ag-dashboard">
	<!-- High Priority HUD Overlay -->
	<header class="ag-hud">
		<button class="ag-hud__login" aria-label="Login to Satellite Dashboard">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M11 16L15 12M15 12L11 8M15 12H3M13 3H16C18.7614 3 21 5.23858 21 8V16C21 18.7614 18.7614 21 16 21H13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</button>
	</header>

	<main class="ag-scene">
		<Canvas>
			<T.PerspectiveCamera
				makeDefault
				position.x={0}
				position.y={0}
				position.z={15}
				oncreate={({ ref }) => ref.lookAt(0, 0, 0)}
			/>

			<T.DirectionalLight position.x={5} position.y={10} position.z={5} intensity={4} />
			<T.PointLight position.x={-10} position.y={-10} position.z={-10} intensity={2} color="#2d5af6" />
			<T.AmbientLight intensity={0.4} />

			<T.Group>
				<T.Mesh>
					<T.SphereGeometry args={[4.5, 64, 64]} />
					<T.MeshStandardMaterial 
						color="#2d5af6" 
						roughness={0.25} 
						metalness={0.8} 
						emissive="#0a1a3a"
						emissiveIntensity={0.2}
					/>
				</T.Mesh>
				
				<T.Mesh scale={1.03}>
					<T.SphereGeometry args={[4.5, 64, 64]} />
					<T.MeshStandardMaterial 
						color="#5a8fff" 
						transparent 
						opacity={0.08} 
						side={1}
					/>
				</T.Mesh>
			</T.Group>
		</Canvas>
	</main>
</div>

<style lang="scss">
	:global(body) {
		margin: 0;
		padding: 0;
		background: #000;
		overflow: hidden;
		font-family: 'Inter', sans-serif;
		color: #fff;
	}

	.ag-dashboard {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: radial-gradient(circle at center, #0a0a25 0%, #000000 100%);
	}

	.ag-hud {
		position: fixed;
		top: 3rem;
		right: 3rem;
		z-index: 10000;
		pointer-events: none;

		&__login {
			pointer-events: auto;
			background: rgba(255, 255, 255, 0.05);
			backdrop-filter: blur(24px);
			border: 1px solid rgba(255, 255, 255, 0.1);
			color: #fff;
			width: 60px;
			height: 60px;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			cursor: pointer;
			transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
			box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);

			svg {
				width: 28px;
				height: 28px;
				opacity: 0.8;
			}

			&:hover {
				background: rgba(255, 255, 255, 0.15);
				transform: scale(1.1) translateY(-2px);
				border-color: rgba(255, 255, 255, 0.25);
				
				svg {
					opacity: 1;
				}
			}
		}
	}

	.ag-scene {
		width: 100%;
		height: 100%;
		z-index: 1;
	}
</style>
