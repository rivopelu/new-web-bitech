import {
  MdEmail,
  MdPhone,
  MdPinDrop,
  MdLocationOn,
  MdWhatsapp,
  MdContactMail,
} from "react-icons/md";
import { Card, CardBody } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import { motion } from "framer-motion";

import { PageContainer } from "@/components/PageContainer";

export function ContactSection() {
  // Preserve existing contact data exactly as is
  const dataContact = [
    {
      label: "Telepon / Wa",
      value: "+628 5156 078 801",
      icon: MdPhone,
      url: "tel:+6285156078801",
    },
    {
      label: "email",
      value: "info@bitech.id",
      icon: MdEmail,
      url: "mailto:info@bitech.id",
    },
    {
      label: "Alamat Kantor",
      value: "Girian, Bitung, Sulawesi Utara",
      icon: MdPinDrop,
      url: "https://maps.app.goo.gl/TbgAukbSc8bYy4sKA",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // Enhanced contact data with colors
  const enhancedContactData = dataContact.map((item, index) => ({
    ...item,
    color:
      index === 0
        ? "text-green-500"
        : index === 1
          ? "text-blue-500"
          : "text-red-500",
    bgColor:
      index === 0 ? "bg-green-50" : index === 1 ? "bg-blue-50" : "bg-red-50",
    borderColor:
      index === 0
        ? "border-green-200"
        : index === 1
          ? "border-blue-200"
          : "border-red-200",
  }));

  return (
    <section
      className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white"
      id="contact"
    >
      <PageContainer>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Header Section */}
          <motion.div className="text-center space-y-6" variants={itemVariants}>
            {/* Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-600 text-sm font-medium"
              variants={itemVariants}
            >
              <MdContactMail className="mr-2" />
              Hubungi Kami
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight"
              variants={itemVariants}
            >
              <span className="text-primary">Mari Diskusikan</span>
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-blue-500 bg-clip-text text-transparent">
                Proyek Digital Anda
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Siap untuk memulai transformasi digital? Tim ahli kami siap
              membantu mewujudkan visi teknologi Anda. Hubungi kami sekarang
              untuk konsultasi gratis dan solusi yang tepat untuk bisnis Anda.
            </motion.p>
          </motion.div>

          {/* Contact Cards and Map Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <motion.div className="space-y-8" variants={itemVariants}>
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  Informasi <span className="text-primary">Kontak</span>
                </h3>
                <p className="text-gray-600 mb-8">
                  Jangan ragu untuk menghubungi kami melalui berbagai channel
                  yang tersedia. Kami akan merespons dengan cepat dan
                  profesional.
                </p>
              </motion.div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {enhancedContactData.map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={i}
                      variants={cardVariants}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card
                        isPressable
                        as="a"
                        className={`border-2 ${item.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 bg-white hover:${item.bgColor} group`}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <CardBody className="p-6">
                          <div className="flex items-center space-x-4">
                            {/* Icon */}
                            <motion.div
                              className={`p-4 rounded-2xl ${item.bgColor} ${item.color} group-hover:scale-110 transition-transform duration-300`}
                              whileHover={{ rotate: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Icon className="text-2xl" />
                            </motion.div>

                            {/* Content */}
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-gray-900 capitalize group-hover:text-primary transition-colors duration-300">
                                {item.label}
                              </h4>
                              <p className="text-gray-600 mt-1 group-hover:text-gray-700 transition-colors duration-300">
                                {item.value}
                              </p>
                            </div>

                            {/* Arrow indicator */}
                            <motion.div
                              className="text-gray-400 group-hover:text-primary transition-colors duration-300"
                              whileHover={{ x: 5 }}
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </motion.div>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Quick Action CTA */}
              <motion.div
                className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6"
                variants={itemVariants}
              >
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  Butuh Respons Cepat?
                </h4>
                <p className="text-gray-600 mb-4">
                  Hubungi langsung via WhatsApp untuk konsultasi instan dan
                  diskusi kebutuhan proyek Anda.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    as={Link}
                    className="w-full sm:w-auto px-6 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    color="primary"
                    href="https://wa.me/6285156078801"
                    radius="lg"
                    size="lg"
                    target="_blank"
                    startContent={<MdWhatsapp className="text-xl" />}
                  >
                    Chat WhatsApp
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Map Section */}
            <motion.div className="space-y-6" variants={itemVariants}>
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Lokasi <span className="text-primary">Kantor</span>
                </h3>
                <p className="text-gray-600 mb-6">
                  Kunjungi kantor kami di Bitung, Sulawesi Utara untuk diskusi
                  langsung mengenai proyek Anda.
                </p>
              </motion.div>

              <motion.div
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Map container with enhanced styling */}
                <div className="relative h-[400px] lg:h-[500px] bg-gray-100">
                  <iframe
                    allowFullScreen={true}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15954.191867247328!2d125.1324395!3d1.4458888!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32870130698bf26b%3A0xcaff1a2348b6c051!2sbitech.id%20-%20Solusi%20Teknologi%20Digital!5e0!3m2!1sen!2sid!4v1720105446709!5m2!1sen!2sid"
                    title="Lokasi Kantor Bitech.id"
                  />

                  {/* Map overlay with address */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary-100 rounded-lg">
                          <MdLocationOn className="text-primary text-xl" />
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900">
                            PT. Bitung Teknologi Digital
                          </h5>
                          <p className="text-sm text-gray-600">
                            Girian, Bitung, Sulawesi Utara
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
