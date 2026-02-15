<script setup>
import Input from "~/components/client-dashboard/Input.vue";

definePageMeta({
  layout: "dashboard",
});
const options = [
  { value: "hidden", label: "Select a category" },
  { value: "web", label: "Web Development" },
  { value: "ui", label: "UI / UX Design" },
  { value: "seo", label: "SEO" },
];

import { ref } from "vue";
import Modal from "~/components/Modal.vue";
import FileInput from "~/components/client-dashboard/FileInput.vue";
import SelectFiled from "~/components/client-dashboard/SelectFiled.vue";

const open = ref(false);
const isMoneyOpen = ref(false);

const selectedCurrency = ref({ symbol: "$", name: "USD" }); // default

const currencies = [
  { symbol: "$", name: "USD" },
  { symbol: "¥", name: "JPY" },
  { symbol: "৳", name: "BDT" },
  { symbol: "€", name: "EUR" },
];

const selectCurrency = (currency) => {
  selectedCurrency.value = currency;
  isMoneyOpen.value = false; // close dropdown after selecting
};
</script>
<template>
  <div
    class="rounded-xl bg-secondary-background shadow-lg p-3.5 md:p-6 lg:p-10 w-full overflow-x-hidden"
  >
    <div
      class="w-full flex justify-between flex-wrap gap-4 lg:gap-10 items-stretch"
    >
      <Input
        className="md:min-w-[300px] max-w-[350px]"
        name="search"
        placeholder="Search here..."
      >
        <template #left>
          <svg
            class="text-ash"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m21 21-4.34-4.34" />
            <circle cx="11" cy="11" r="8" />
          </svg>
        </template>

        <template #right>
          <svg
            class="text-ash"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" x2="16.65" y1="21" y2="16.65" />
            <line x1="11" x2="11" y1="8" y2="14" />
            <line x1="8" x2="14" y1="11" y2="11" />
          </svg>
        </template>
      </Input>

      <button class="btn-primary rounded-lg py-2.5" @click="open = true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-circle-plus-icon lucide-circle-plus"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
        <span>Add New Contract</span>
      </button>
    </div>

    <!-- table -->
    <div class="mt-10 overflow-x-auto w-full">
      <table class="w-full">
        <thead>
          <tr class="bg-[#E6F2F4]">
            <th class="table-head">SL.</th>
            <th class="table-head">Name</th>
            <th class="table-head">Email</th>
            <th class="table-head">Message</th>
            <th class="table-head">Action</th>
          </tr>
        </thead>
        <tbody class="[&_td]:px-5 [&_td]:py-[18px] [&_td]:whitespace-nowrap">
          <tr>
            <td>1</td>
            <td>John Doe</td>
            <td>john.doe@example.com</td>
            <td>Hello, I'm interested in your services.</td>
            <td class="inline-flex gap-4 items-center">
              <svg
                class="text-green-700 btn"
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                />
                <path
                  d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
                />
              </svg>
              <svg
                class="btn"
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 22C1.45 22 0.979333 21.8043 0.588 21.413C0.196667 21.0217 0.000666667 20.5507 0 20V18C0 17.7167 0.096 17.4793 0.288 17.288C0.48 17.0967 0.717333 17.0007 1 17C1.28267 16.9993 1.52033 17.0953 1.713 17.288C1.90567 17.4807 2.00133 17.718 2 18V20H4C4.28333 20 4.521 20.096 4.713 20.288C4.905 20.48 5.00067 20.7173 5 21C4.99933 21.2827 4.90333 21.5203 4.712 21.713C4.52067 21.9057 4.28333 22.0013 4 22H2ZM20 22H18C17.7167 22 17.4793 21.904 17.288 21.712C17.0967 21.52 17.0007 21.2827 17 21C16.9993 20.7173 17.0953 20.48 17.288 20.288C17.4807 20.096 17.718 20 18 20H20V18C20 17.7167 20.096 17.4793 20.288 17.288C20.48 17.0967 20.7173 17.0007 21 17C21.2827 16.9993 21.5203 17.0953 21.713 17.288C21.9057 17.4807 22.0013 17.718 22 18V20C22 20.55 21.8043 21.021 21.413 21.413C21.0217 21.805 20.5507 22.0007 20 22ZM11 17.5C9.23333 17.5 7.6 17.0333 6.1 16.1C4.6 15.1667 3.425 13.8917 2.575 12.275C2.475 12.075 2.4 11.871 2.35 11.663C2.3 11.455 2.275 11.2423 2.275 11.025C2.275 10.7917 2.3 10.5667 2.35 10.35C2.4 10.1333 2.475 9.925 2.575 9.725C3.425 8.10833 4.6 6.83333 6.1 5.9C7.6 4.96667 9.23333 4.5 11 4.5C12.7667 4.5 14.4 4.96667 15.9 5.9C17.4 6.83333 18.575 8.10833 19.425 9.725C19.525 9.925 19.6 10.1293 19.65 10.338C19.7 10.5467 19.725 10.7673 19.725 11C19.725 11.2327 19.7 11.4537 19.65 11.663C19.6 11.8723 19.525 12.0763 19.425 12.275C18.575 13.8917 17.4 15.1667 15.9 16.1C14.4 17.0333 12.7667 17.5 11 17.5ZM11 14.5C11.9667 14.5 12.7917 14.1583 13.475 13.475C14.1583 12.7917 14.5 11.9667 14.5 11C14.5 10.0333 14.1583 9.20833 13.475 8.525C12.7917 7.84167 11.9667 7.5 11 7.5C10.0333 7.5 9.20833 7.84167 8.525 8.525C7.84167 9.20833 7.5 10.0333 7.5 11C7.5 11.9667 7.84167 12.7917 8.525 13.475C9.20833 14.1583 10.0333 14.5 11 14.5ZM11 12.5C10.5833 12.5 10.229 12.3543 9.937 12.063C9.645 11.7717 9.49933 11.4173 9.5 11C9.50067 10.5827 9.64667 10.2287 9.938 9.938C10.2293 9.64733 10.5833 9.50133 11 9.5C11.4167 9.49867 11.771 9.64467 12.063 9.938C12.355 10.2313 12.5007 10.5853 12.5 11C12.4993 11.4147 12.3537 11.769 12.063 12.063C11.7723 12.357 11.418 12.5027 11 12.5ZM22 2V4C22 4.28333 21.904 4.521 21.712 4.713C21.52 4.905 21.2827 5.00067 21 5C20.7173 4.99933 20.48 4.90333 20.288 4.712C20.096 4.52067 20 4.28333 20 4V2H18C17.7167 2 17.4793 1.904 17.288 1.712C17.0967 1.52 17.0007 1.28267 17 1C16.9993 0.717333 17.0953 0.48 17.288 0.288C17.4807 0.096 17.718 0 18 0H20C20.55 0 21.021 0.196 21.413 0.588C21.805 0.98 22.0007 1.45067 22 2ZM2 0H4C4.28333 0 4.521 0.096 4.713 0.288C4.905 0.48 5.00067 0.717333 5 1C4.99933 1.28267 4.90333 1.52033 4.712 1.713C4.52067 1.90567 4.28333 2.00133 4 2H2V4C2 4.28333 1.904 4.521 1.712 4.713C1.52 4.905 1.28267 5.00067 1 5C0.717333 4.99933 0.48 4.90333 0.288 4.712C0.096 4.52067 0 4.28333 0 4V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196667 1.45067 0.000666667 2 0Z"
                  fill="#FF6B00"
                />
              </svg>
              <svg
                class="btn"
                width="18"
                height="21"
                viewBox="0 0 18 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_12_1489"
                  style="mask-type: luminance"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="18"
                  height="21"
                >
                  <path
                    d="M1 4H17M6 1H12"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M3 7H15V18.5C15 18.8978 14.842 19.2794 14.5607 19.5607C14.2794 19.842 13.8978 20 13.5 20H4.5C4.10218 20 3.72064 19.842 3.43934 19.5607C3.15804 19.2794 3 18.8978 3 18.5V7Z"
                    fill="white"
                    stroke="white"
                    stroke-width="2"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M7 11L11 15M11 11L7 15"
                    stroke="black"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </mask>
                <g mask="url(#mask0_12_1489)">
                  <path d="M-3 -1.5H21V22.5H-3V-1.5Z" fill="#F34150" />
                </g>
              </svg>
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>John Doe</td>
            <td>john.doe@example.com</td>
            <td>Hello, I'm interested in your services.</td>
            <td class="inline-flex gap-4 items-center">
              <svg
                width="17"
                height="17"
                viewBox="0 0 17 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M15.9672 15.0078H9.59018C9.17618 15.0078 8.84018 15.3438 8.84018 15.7578C8.84018 16.1718 9.17618 16.5078 9.59018 16.5078H15.9672C16.3812 16.5078 16.7172 16.1718 16.7172 15.7578C16.7172 15.3438 16.3812 15.0078 15.9672 15.0078Z"
                  fill="#008152"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M5.72531 3.99937C5.82475 3.86711 6.01252 3.84034 6.14496 3.93956L11.3249 7.81996C11.4576 7.91937 11.4845 8.10758 11.385 8.24017L6.56528 14.66C5.40528 16.21 3.65528 16.52 2.44528 16.52C1.69528 16.52 1.15528 16.4 1.09528 16.39C0.965278 16.36 0.845278 16.27 0.775278 16.15C0.705278 16.02 -1.01472 12.96 0.905278 10.41L5.72531 3.99937Z"
                  fill="#008152"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.3153 5.67L12.6453 6.56073C12.5458 6.69295 12.3581 6.71969 12.2257 6.62049L7.04485 2.73946C6.91245 2.64028 6.88532 2.45265 6.9842 2.32003L7.65528 1.42C8.34528 0.49 9.41528 0 10.4953 0C11.2353 0 11.9753 0.23 12.6153 0.71C13.3653 1.28 13.8553 2.11 13.9953 3.04C14.1253 3.98 13.8853 4.91 13.3153 5.67Z"
                  fill="#008152"
                />
              </svg>

              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 22C1.45 22 0.979333 21.8043 0.588 21.413C0.196667 21.0217 0.000666667 20.5507 0 20V18C0 17.7167 0.096 17.4793 0.288 17.288C0.48 17.0967 0.717333 17.0007 1 17C1.28267 16.9993 1.52033 17.0953 1.713 17.288C1.90567 17.4807 2.00133 17.718 2 18V20H4C4.28333 20 4.521 20.096 4.713 20.288C4.905 20.48 5.00067 20.7173 5 21C4.99933 21.2827 4.90333 21.5203 4.712 21.713C4.52067 21.9057 4.28333 22.0013 4 22H2ZM20 22H18C17.7167 22 17.4793 21.904 17.288 21.712C17.0967 21.52 17.0007 21.2827 17 21C16.9993 20.7173 17.0953 20.48 17.288 20.288C17.4807 20.096 17.718 20 18 20H20V18C20 17.7167 20.096 17.4793 20.288 17.288C20.48 17.0967 20.7173 17.0007 21 17C21.2827 16.9993 21.5203 17.0953 21.713 17.288C21.9057 17.4807 22.0013 17.718 22 18V20C22 20.55 21.8043 21.021 21.413 21.413C21.0217 21.805 20.5507 22.0007 20 22ZM11 17.5C9.23333 17.5 7.6 17.0333 6.1 16.1C4.6 15.1667 3.425 13.8917 2.575 12.275C2.475 12.075 2.4 11.871 2.35 11.663C2.3 11.455 2.275 11.2423 2.275 11.025C2.275 10.7917 2.3 10.5667 2.35 10.35C2.4 10.1333 2.475 9.925 2.575 9.725C3.425 8.10833 4.6 6.83333 6.1 5.9C7.6 4.96667 9.23333 4.5 11 4.5C12.7667 4.5 14.4 4.96667 15.9 5.9C17.4 6.83333 18.575 8.10833 19.425 9.725C19.525 9.925 19.6 10.1293 19.65 10.338C19.7 10.5467 19.725 10.7673 19.725 11C19.725 11.2327 19.7 11.4537 19.65 11.663C19.6 11.8723 19.525 12.0763 19.425 12.275C18.575 13.8917 17.4 15.1667 15.9 16.1C14.4 17.0333 12.7667 17.5 11 17.5ZM11 14.5C11.9667 14.5 12.7917 14.1583 13.475 13.475C14.1583 12.7917 14.5 11.9667 14.5 11C14.5 10.0333 14.1583 9.20833 13.475 8.525C12.7917 7.84167 11.9667 7.5 11 7.5C10.0333 7.5 9.20833 7.84167 8.525 8.525C7.84167 9.20833 7.5 10.0333 7.5 11C7.5 11.9667 7.84167 12.7917 8.525 13.475C9.20833 14.1583 10.0333 14.5 11 14.5ZM11 12.5C10.5833 12.5 10.229 12.3543 9.937 12.063C9.645 11.7717 9.49933 11.4173 9.5 11C9.50067 10.5827 9.64667 10.2287 9.938 9.938C10.2293 9.64733 10.5833 9.50133 11 9.5C11.4167 9.49867 11.771 9.64467 12.063 9.938C12.355 10.2313 12.5007 10.5853 12.5 11C12.4993 11.4147 12.3537 11.769 12.063 12.063C11.7723 12.357 11.418 12.5027 11 12.5ZM22 2V4C22 4.28333 21.904 4.521 21.712 4.713C21.52 4.905 21.2827 5.00067 21 5C20.7173 4.99933 20.48 4.90333 20.288 4.712C20.096 4.52067 20 4.28333 20 4V2H18C17.7167 2 17.4793 1.904 17.288 1.712C17.0967 1.52 17.0007 1.28267 17 1C16.9993 0.717333 17.0953 0.48 17.288 0.288C17.4807 0.096 17.718 0 18 0H20C20.55 0 21.021 0.196 21.413 0.588C21.805 0.98 22.0007 1.45067 22 2ZM2 0H4C4.28333 0 4.521 0.096 4.713 0.288C4.905 0.48 5.00067 0.717333 5 1C4.99933 1.28267 4.90333 1.52033 4.712 1.713C4.52067 1.90567 4.28333 2.00133 4 2H2V4C2 4.28333 1.904 4.521 1.712 4.713C1.52 4.905 1.28267 5.00067 1 5C0.717333 4.99933 0.48 4.90333 0.288 4.712C0.096 4.52067 0 4.28333 0 4V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196667 1.45067 0.000666667 2 0Z"
                  fill="#FF6B00"
                />
              </svg>
              <svg
                width="18"
                height="21"
                viewBox="0 0 18 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_12_1489"
                  style="mask-type: luminance"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="18"
                  height="21"
                >
                  <path
                    d="M1 4H17M6 1H12"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M3 7H15V18.5C15 18.8978 14.842 19.2794 14.5607 19.5607C14.2794 19.842 13.8978 20 13.5 20H4.5C4.10218 20 3.72064 19.842 3.43934 19.5607C3.15804 19.2794 3 18.8978 3 18.5V7Z"
                    fill="white"
                    stroke="white"
                    stroke-width="2"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M7 11L11 15M11 11L7 15"
                    stroke="black"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </mask>
                <g mask="url(#mask0_12_1489)">
                  <path d="M-3 -1.5H21V22.5H-3V-1.5Z" fill="#F34150" />
                </g>
              </svg>
            </td>
          </tr>
          <tr>
            <td>3</td>
            <td>John Doe</td>
            <td>john.doe@example.com</td>
            <td>Hello, I'm interested in your services.</td>
            <td class="inline-flex gap-4 items-center">
              <svg
                width="17"
                height="17"
                viewBox="0 0 17 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M15.9672 15.0078H9.59018C9.17618 15.0078 8.84018 15.3438 8.84018 15.7578C8.84018 16.1718 9.17618 16.5078 9.59018 16.5078H15.9672C16.3812 16.5078 16.7172 16.1718 16.7172 15.7578C16.7172 15.3438 16.3812 15.0078 15.9672 15.0078Z"
                  fill="#008152"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M5.72531 3.99937C5.82475 3.86711 6.01252 3.84034 6.14496 3.93956L11.3249 7.81996C11.4576 7.91937 11.4845 8.10758 11.385 8.24017L6.56528 14.66C5.40528 16.21 3.65528 16.52 2.44528 16.52C1.69528 16.52 1.15528 16.4 1.09528 16.39C0.965278 16.36 0.845278 16.27 0.775278 16.15C0.705278 16.02 -1.01472 12.96 0.905278 10.41L5.72531 3.99937Z"
                  fill="#008152"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.3153 5.67L12.6453 6.56073C12.5458 6.69295 12.3581 6.71969 12.2257 6.62049L7.04485 2.73946C6.91245 2.64028 6.88532 2.45265 6.9842 2.32003L7.65528 1.42C8.34528 0.49 9.41528 0 10.4953 0C11.2353 0 11.9753 0.23 12.6153 0.71C13.3653 1.28 13.8553 2.11 13.9953 3.04C14.1253 3.98 13.8853 4.91 13.3153 5.67Z"
                  fill="#008152"
                />
              </svg>

              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 22C1.45 22 0.979333 21.8043 0.588 21.413C0.196667 21.0217 0.000666667 20.5507 0 20V18C0 17.7167 0.096 17.4793 0.288 17.288C0.48 17.0967 0.717333 17.0007 1 17C1.28267 16.9993 1.52033 17.0953 1.713 17.288C1.90567 17.4807 2.00133 17.718 2 18V20H4C4.28333 20 4.521 20.096 4.713 20.288C4.905 20.48 5.00067 20.7173 5 21C4.99933 21.2827 4.90333 21.5203 4.712 21.713C4.52067 21.9057 4.28333 22.0013 4 22H2ZM20 22H18C17.7167 22 17.4793 21.904 17.288 21.712C17.0967 21.52 17.0007 21.2827 17 21C16.9993 20.7173 17.0953 20.48 17.288 20.288C17.4807 20.096 17.718 20 18 20H20V18C20 17.7167 20.096 17.4793 20.288 17.288C20.48 17.0967 20.7173 17.0007 21 17C21.2827 16.9993 21.5203 17.0953 21.713 17.288C21.9057 17.4807 22.0013 17.718 22 18V20C22 20.55 21.8043 21.021 21.413 21.413C21.0217 21.805 20.5507 22.0007 20 22ZM11 17.5C9.23333 17.5 7.6 17.0333 6.1 16.1C4.6 15.1667 3.425 13.8917 2.575 12.275C2.475 12.075 2.4 11.871 2.35 11.663C2.3 11.455 2.275 11.2423 2.275 11.025C2.275 10.7917 2.3 10.5667 2.35 10.35C2.4 10.1333 2.475 9.925 2.575 9.725C3.425 8.10833 4.6 6.83333 6.1 5.9C7.6 4.96667 9.23333 4.5 11 4.5C12.7667 4.5 14.4 4.96667 15.9 5.9C17.4 6.83333 18.575 8.10833 19.425 9.725C19.525 9.925 19.6 10.1293 19.65 10.338C19.7 10.5467 19.725 10.7673 19.725 11C19.725 11.2327 19.7 11.4537 19.65 11.663C19.6 11.8723 19.525 12.0763 19.425 12.275C18.575 13.8917 17.4 15.1667 15.9 16.1C14.4 17.0333 12.7667 17.5 11 17.5ZM11 14.5C11.9667 14.5 12.7917 14.1583 13.475 13.475C14.1583 12.7917 14.5 11.9667 14.5 11C14.5 10.0333 14.1583 9.20833 13.475 8.525C12.7917 7.84167 11.9667 7.5 11 7.5C10.0333 7.5 9.20833 7.84167 8.525 8.525C7.84167 9.20833 7.5 10.0333 7.5 11C7.5 11.9667 7.84167 12.7917 8.525 13.475C9.20833 14.1583 10.0333 14.5 11 14.5ZM11 12.5C10.5833 12.5 10.229 12.3543 9.937 12.063C9.645 11.7717 9.49933 11.4173 9.5 11C9.50067 10.5827 9.64667 10.2287 9.938 9.938C10.2293 9.64733 10.5833 9.50133 11 9.5C11.4167 9.49867 11.771 9.64467 12.063 9.938C12.355 10.2313 12.5007 10.5853 12.5 11C12.4993 11.4147 12.3537 11.769 12.063 12.063C11.7723 12.357 11.418 12.5027 11 12.5ZM22 2V4C22 4.28333 21.904 4.521 21.712 4.713C21.52 4.905 21.2827 5.00067 21 5C20.7173 4.99933 20.48 4.90333 20.288 4.712C20.096 4.52067 20 4.28333 20 4V2H18C17.7167 2 17.4793 1.904 17.288 1.712C17.0967 1.52 17.0007 1.28267 17 1C16.9993 0.717333 17.0953 0.48 17.288 0.288C17.4807 0.096 17.718 0 18 0H20C20.55 0 21.021 0.196 21.413 0.588C21.805 0.98 22.0007 1.45067 22 2ZM2 0H4C4.28333 0 4.521 0.096 4.713 0.288C4.905 0.48 5.00067 0.717333 5 1C4.99933 1.28267 4.90333 1.52033 4.712 1.713C4.52067 1.90567 4.28333 2.00133 4 2H2V4C2 4.28333 1.904 4.521 1.712 4.713C1.52 4.905 1.28267 5.00067 1 5C0.717333 4.99933 0.48 4.90333 0.288 4.712C0.096 4.52067 0 4.28333 0 4V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196667 1.45067 0.000666667 2 0Z"
                  fill="#FF6B00"
                />
              </svg>
              <svg
                width="18"
                height="21"
                viewBox="0 0 18 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_12_1489"
                  style="mask-type: luminance"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="18"
                  height="21"
                >
                  <path
                    d="M1 4H17M6 1H12"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M3 7H15V18.5C15 18.8978 14.842 19.2794 14.5607 19.5607C14.2794 19.842 13.8978 20 13.5 20H4.5C4.10218 20 3.72064 19.842 3.43934 19.5607C3.15804 19.2794 3 18.8978 3 18.5V7Z"
                    fill="white"
                    stroke="white"
                    stroke-width="2"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M7 11L11 15M11 11L7 15"
                    stroke="black"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </mask>
                <g mask="url(#mask0_12_1489)">
                  <path d="M-3 -1.5H21V22.5H-3V-1.5Z" fill="#F34150" />
                </g>
              </svg>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <Modal v-model="open">
    <div class="space-y-6 mt-6">
      <SelectFiled label="Project Type" name="name" :options="options" />
      <Input
        label="Budget"
        type="number"
        v-model="budget"
        @input="validateBudget"
        min="1"
        placeholder="Enter Budget"
      >
        <template #left>
          <div class="relative">
            <span
              @click="isMoneyOpen = !isMoneyOpen"
              class="cursor-pointer leading-0 text-sm flex gap-1 items-center text-text"
            >
              {{ selectedCurrency.symbol }}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-down-icon lucide-chevron-down"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>

            <div
              v-if="isMoneyOpen"
              class="absolute top-8 -left-4 mt-1 w-28 bg-secondary-background border border-gray-300 dark:border-gray-600 rounded-md shadow-md z-50"
            >
              <span
                v-for="currency in currencies"
                :key="currency.symbol"
                @click="selectCurrency(currency)"
                class="flex justify-between px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
              >
                <span>{{ currency.symbol }}</span>
                <span class="text-gray-500 text-sm">{{ currency.name }}</span>
              </span>
            </div>
          </div>
        </template>
      </Input>

      <Input label="Dateline" type="date" placeholder="Dateline" />
      <Input label="Reference Site" placeholder="Site Url" />
      <FileInput
        label="Requirement File"
        accept="application/pdf"
        name="file"
        placeholder="File"
      />

      <div class="flex flex-col gap-2.5">
        <label for="" class="input-label">Message</label>
        <textarea
          name=""
          class="input-shadow border border-stock/10 dark:border-c-gray/10 rounded-xl flex items-center focus:outline-none focus:border-primary w-full p-4 placeholder:text-ash"
          id=""
          placeholder="Write message"
        ></textarea>
      </div>
      <button class="btn-primary rounded-lg w-full">Save</button>
    </div>
  </Modal>
</template>
