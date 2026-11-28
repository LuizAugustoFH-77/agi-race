import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RACERS } from '../data/racers';

export type PropKey =
  | 'item_box'
  | 'token_coin'
  | 'rlhf_rocket'
  | 'glitch_peel'
  | 'agi_rocket'
  | 'gpu_tower'
  | 'palm_tree'
  | 'autumn_tree'
  | 'spaceport_mech'
  | 'pagoda_temple'
  | 'stadium_grandstand'
  | 'beach_lighthouse'
  | 'canyon_arch'
  | 'glass_tunnel_arch'
  | 'quantum_ring_gate'
  | 'server_monolith'
  | 'wind_turbine'
  | 'floating_crystal_island'
  | 'boulder_cluster'
  | 'agi_core_monument'
  | 'p_switch_gate'
  | 'biome_portal_arch'
  | 'token_shard'
  | 'highway_sign_gantry';

export class AssetLoader {
  private loader = new GLTFLoader();
  private racerTemplates = new Map<string, THREE.Group>();
  private propTemplates = new Map<PropKey, THREE.Group>();
  private loaded = false;

  public async preloadAll(onProgress?: (pct: number, label: string) => void): Promise<void> {
    if (this.loaded) {
      onProgress?.(100, 'Pronto!');
      return;
    }

    const props: PropKey[] = [
      'item_box',
      'token_coin',
      'rlhf_rocket',
      'glitch_peel',
      'agi_rocket',
      'gpu_tower',
      'palm_tree',
      'autumn_tree',
      'spaceport_mech',
      'pagoda_temple',
      'stadium_grandstand',
      'beach_lighthouse',
      'canyon_arch',
      'glass_tunnel_arch',
      'quantum_ring_gate',
      'server_monolith',
      'wind_turbine',
      'floating_crystal_island',
      'boulder_cluster',
      'agi_core_monument',
      'p_switch_gate',
      'biome_portal_arch',
      'token_shard',
      'highway_sign_gantry',
    ];
    const total = RACERS.length + props.length;
    let done = 0;

    const enableShadows = (root: THREE.Object3D) => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = true;
          m.receiveShadow = true;
        }
      });
    };

    const resolveAssetUrl = (url: string): string =>
      `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`;

    const loadGLB = (url: string): Promise<THREE.Group> =>
      new Promise((resolve, reject) => {
        this.loader.load(
          resolveAssetUrl(url),
          (gltf) => {
            enableShadows(gltf.scene);
            resolve(gltf.scene);
          },
          undefined,
          (err) => reject(err)
        );
      });

    await Promise.all(
      RACERS.map(async (r) => {
        const scene = await loadGLB(r.modelPath);
        this.racerTemplates.set(r.id, scene);
        done++;
        onProgress?.(Math.round((done / total) * 100), `Carregando piloto ${r.name}...`);
      })
    );

    await Promise.all(
      props.map(async (key) => {
        const scene = await loadGLB(`/models/props/${key}.glb`);
        this.propTemplates.set(key, scene);
        done++;
        onProgress?.(Math.round((done / total) * 100), 'Preparando os circuitos...');
      })
    );

    this.loaded = true;
  }

  public cloneRacer(id: string): THREE.Group {
    const tmpl = this.racerTemplates.get(id);
    if (!tmpl) return new THREE.Group();
    const clone = tmpl.clone(true);
    const wrapper = new THREE.Group();
    clone.rotation.y = Math.PI;
    wrapper.add(clone);
    return wrapper;
  }

  public cloneProp(key: PropKey): THREE.Group {
    const tmpl = this.propTemplates.get(key);
    if (!tmpl) return new THREE.Group();
    return tmpl.clone(true);
  }
}
