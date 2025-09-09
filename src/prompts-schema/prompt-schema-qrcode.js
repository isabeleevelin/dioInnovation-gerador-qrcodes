import chalk from "chalk";

const PromptSchemaQrCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o QR CODE"),
  },
  {
    name:"type",
    description: chalk.yellow("Escolha entre o tipo de QR CODE (1- NORMAL ou (2- TERMINAL"),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas entre 1 ou 2"),
    required: true
  }
];

export default PromptSchemaQrCode;
