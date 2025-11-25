import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

@Component({
  selector: 'app-frip',
  templateUrl: './frip.component.html',
  styleUrls: ['./frip.component.scss']
})
export class FripComponent implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef;

  ngAfterViewInit(): void {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ canvas: this.canvasRef.nativeElement });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // إضافة خلفية صورة
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('assets/bg.jpg', (texture) => {
      scene.background = texture;
    });

    // الإضاءة
    const light = new THREE.HemisphereLight(0xffffff, 0x444444);
    scene.add(light);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 7.5);
    scene.add(dirLight);

    // التحكم في الكاميرا
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.update();

    // تحميل المجسم
    const loader = new GLTFLoader();
    loader.load(
      'assets/models/mannequin.glb',
      (gltf) => {
        console.log('Model loaded');
        gltf.scene.scale.set(1, 1, 1);
        gltf.scene.position.set(0, 0, 0);
        scene.add(gltf.scene);
      },
      undefined,
      (error) => {
        console.error('Error loading model:', error);
      }
    );

    camera.position.z = 5;

    // أنيميشن
    function animate() {
      requestAnimationFrame(animate);
      controls.update(); // تحديث التحكمات
      renderer.render(scene, camera);
    }

    animate();
  }
}
