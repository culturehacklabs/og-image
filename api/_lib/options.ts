interface Options {
    args: string[];
    headless: boolean;
}

export async function getOptions(_isDev: boolean) {
    const options: Options = {
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
        ],
        headless: true,
    };

    return options;
}
