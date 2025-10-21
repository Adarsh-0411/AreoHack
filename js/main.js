function renderLoop()
 {
    requestAnimationFrame(renderLoop);
    controls.update(); // keeps orbit controls smooth
    renderer.render(scene, camera);
}
window.addEventListener('load', () => 
    {
    setupThreeJS();     
    createCube();       
    renderLoop();       
});
window.addEventListener('resize', () => 
    {
    const container = document.getElementById('cubeCanvas');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});
