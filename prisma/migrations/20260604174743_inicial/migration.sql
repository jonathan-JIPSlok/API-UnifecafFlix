-- CreateTable
CREATE TABLE `tbl_filmesunifecafflix` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(100) NOT NULL,
    `sipnose` TEXT NOT NULL,
    `diretor` VARCHAR(100) NOT NULL,
    `lancamento` DATE NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
