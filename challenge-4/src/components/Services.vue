<template>
  <section id="services">
    <div class="container">
      <h2>Our Marketing Services</h2>
      <p class="description">
        So, what exactly is digital marketing, and what are the different types of digital marketing channels? We’re glad you asked. Digital marketing is any type of promotional activity done via the web. This includes anything in our list of marketing services
      </p>
      <div class="services-grid">
        <div v-for="service in services" :key="service.id" class="service-card">
          <img :src="getIconPath(service.icon)" :alt="service.title" />
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>

<section id="contact">
  <div class="contact-wrapper">
    <h2>Contact</h2>
    <form @submit.prevent="submitForm" class="contact-form">
      <label for="name">Name</label>
      <input type="text" id="name" v-model="form.name" style="resize: none; background-color: white;" required />

      <label for="email">Email</label>
      <input type="email" id="email" v-model="form.email" style="resize: none; background-color: white;" required />

      <label for="subject">Subject</label>
      <input type="text" id="subject" v-model="form.subject" style="resize: none; background-color: white;" />

      <label for="message">Message</label>
      <textarea id="message" rows="5" v-model="form.message" style="resize: none; background-color: white;" ></textarea>

      <button type="submit">Send message</button>
    </form>
  </div>
</section>

</template>

<script>
import { ref, onMounted } from "vue";
import servicesData from "../assets/services.json";

export default {
  name: "Services",
  setup() {
    const services = ref([]);
    const form = ref({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    const getIconPath = (iconName) => {
      return new URL(`../assets/${iconName}`, import.meta.url).href;
    };

    const submitForm = () => {
      alert(`Thank you, ${form.value.name}! Your message has been sent.`);
      form.value = { name: "", email: "", subject: "", message: "" };
    };

    onMounted(() => {
      services.value = servicesData;
    });

    return { services, getIconPath, form, submitForm };
  },
};
</script>

<style scoped>

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body, html {
  font-family: Arial, sans-serif;
  overflow-x: hidden;
}


.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

h2 {
  font-size: 2rem;
  margin-bottom: 15px;
}

.description {
  color: #555;
  font-size: 1rem;
  max-width: 800px;
  margin: 0 auto 40px auto;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.service-card {
  background-color: #fff;
  border-radius: 10px;
  padding: 30px 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.service-card:hover {
  transform: translateY(-5px);
}

.service-card img {
  width: 60px;
  height: 60px;
  margin-bottom: 15px;
}

.service-card h3 {
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.service-card p {
  font-size: 0.9rem;
  color: #555;
  line-height: 1.5;
}


#contact {
  background-color: #2c3e50;
  padding: 80px 20px;
  color: #fff;
  
}

.contact-wrapper {
  max-width: 800px;
  margin: 0 auto;
}

.contact-wrapper h2 {
  font-size: 2rem;
  margin-bottom: 40px;
  text-align: center;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-form label {
  font-weight: bold;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 14px;
  border-radius: 6px;
  border: none;
  font-size: 1rem;
}

.contact-form button {
  padding: 12px 24px;
  background-color: #0078d4;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.contact-form button:hover {
  background-color: #005fa3;
}

/* --- Responsive --- */
@media (max-width: 1024px) {
  .container {
    padding: 30px 15px;
  }

  .services-grid {
    gap: 20px;
  }

  .service-card {
    padding: 25px 15px;
  }

  #contact {
    padding: 60px 15px;
  }

  .contact-wrapper h2 {
    font-size: 1.8rem;
  }
}

@media (max-width: 768px) {
  .service-card img {
    width: 50px;
    height: 50px;
  }

  .service-card h3 {
    font-size: 1.1rem;
  }

  .service-card p {
    font-size: 0.85rem;
  }

  .contact-form button {
    width: 100%;
    align-self: stretch;
    text-align: center;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.6rem;
  }

  .description {
    font-size: 0.9rem;
  }

  .service-card {
    padding: 20px 10px;
  }

  .service-card img {
    width: 40px;
    height: 40px;
  }

  .service-card h3 {
    font-size: 1rem;
  }

  .service-card p {
    font-size: 0.8rem;
  }

  #contact {
    padding: 40px 10px;
  }

  .contact-wrapper h2 {
    font-size: 1.6rem;
  }
}
</style>
