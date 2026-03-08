const { createApp } = Vue;

createApp({
  data() {
    return {
      tab: 'home',
      name: '亲爱的',
      birthday: '',
      anniversaries: [],
      photos: [],
      newTitle: '',
      newDate: ''
    };
  },
  computed: {
    birthdayText() {
      if (!this.birthday) return '';
      const b = new Date(this.birthday);
      const now = new Date();
      const thisYearBirthday = new Date(now.getFullYear(), b.getMonth(), b.getDate());
      
      let diff;
      if (thisYearBirthday > now) {
        diff = Math.floor((thisYearBirthday - now) / (1000 * 60 * 60 * 24));
      } else {
        const nextYearBirthday = new Date(now.getFullYear() + 1, b.getMonth(), b.getDate());
        diff = Math.floor((nextYearBirthday - now) / (1000 * 60 * 60 * 24));
      }
      return `距离${this.name}生日还有 ${diff} 天`;
    }
  },
  mounted() {
    this.loadData();
  },
  methods: {
    loadData() {
      const data = JSON.parse(localStorage.getItem('loveData')) || {};
      this.name = data.name || '亲爱的';
      this.birthday = data.birthday || '';
      this.anniversaries = data.anniversaries || [];
      this.photos = data.photos || [];
      this.calculateDays();
    },
    calculateDays() {
      this.anniversaries = this.anniversaries.map(item => {
        if (item.date) {
          const start = new Date(item.date);
          const now = new Date();
          const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
          return { ...item, days };
        }
        return item;
      });
    },
    addAnniversary() {
      if (!this.newTitle || !this.newDate) {
        alert('请填写名称和日期');
        return;
      }
      this.anniversaries.push({ title: this.newTitle, date: this.newDate });
      this.calculateDays();
      this.newTitle = '';
      this.newDate = '';
    },
    deleteAnniversary(index) {
      this.anniversaries.splice(index, 1);
    },
    save() {
      const data = {
        name: this.name,
        birthday: this.birthday,
        anniversaries: this.anniversaries,
        photos: this.photos
      };
      localStorage.setItem('loveData', JSON.stringify(data));
      alert('保存成功');
    },
    addPhoto() {
      document.getElementById('photoInput').click();
    },
    onPhotoSelect(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const photo = {
            url: event.target.result,
            date: new Date().toLocaleDateString()
          };
          this.photos.unshift(photo);
        };
        reader.readAsDataURL(file);
      }
      e.target.value = '';
    },
    previewPhoto(photo) {
      window.open(photo.url, '_blank');
    }
  }
}).mount('#app');
