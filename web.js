document.addEventListener('DOMContentLoaded', function() {
    var video = document.querySelector('.header__navbar-video1 video');
    var videoInfo = document.querySelector('header__cake-inf');
  
    window.addEventListener('scroll', function() {
      var videoPosition = video.getBoundingClientRect();
      if (videoPosition.top < window.innerHeight && videoPosition.bottom >= 0) {
        // Hiển thị thông tin về video khi video nằm trong tầm nhìn
        videoInfo.style.display = 'block';
      } else {
        // Ẩn thông tin về video khi video nằm ngoài tầm nhìn
        videoInfo.style.display = 'none';
      }
    });
  });
  